import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useFocusEffect } from '@react-navigation/native';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import * as Location from 'expo-location';
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { Alert, Platform } from 'react-native';
import type {
  CategoryFiltersMapPickerRouteParams,
  HomeStackParamList,
} from '@/navigation/types';
import { APP_ROUTER } from '@/constants/ROUTER';
import { navigateToDetailsFromHomeStack } from '@/navigation/navigate/navigateToDetailsFromHomeStack';
import { ConsoleLogger } from '@/core/logger';
import { resolveAddressFromLatLng, toMapReverseGeocodeResult, validateAddressSearchQuery } from '@/core/location-kit';
import {
  applyMapTapCoordinate,
  applyMyLocationCoordinate,
  applySearchCandidate,
  buildRecommendationPinDataset,
  buildMarkerCardStackVm,
  centerOfBounds,
  createInitialMarkerCardStackVm,
  createMapService,
  getClusteredVisiblePins,
  isCoordinateInBounds,
  resolveMapTopBarInputValue,
  normalizeMapSearchQuery,
  reduceMarkerCardStackVm,
  resolveDeterministicGeocodeCandidate,
  type MapGeocodePort,
  type MapLatLng,
  type MapLatLngBounds,
  type MapPinFlowMode,
  type MapPinSearchStage,
  type PinNearestLimit,
  type MapService,
  shouldSkipMapTopBarSubmit,
} from '@/core/maps/fabric';
import { useBottomTabsVisibility } from '@/hooks/useBottomTabsVisibility';
import { requestUserGeolocation } from '@/utils/requestUserGeolocation';
import {
  MAP_PICKER_DEFAULT_LAT,
  MAP_PICKER_DEFAULT_LNG,
} from './CategoryFiltersMapPicker.constants';
import { CategoryFiltersMapPickerView } from './CategoryFiltersMapPicker.screen';
import type { MapFocusPulse, MapMarkerSyncPulse, MapRegionFitPulse } from './CategoryFiltersMapPicker.types';
import {
  resolvePickedMapSource,
  resolveUseNativeMap,
  shouldShowFallbackMapHint,
} from './utils/mapPickerEnginePolicy';
import {
  MAP_PICKER_CITY_VIEW_BOUNDS,
  MAP_PICKER_CITIES,
  MAP_PICKER_DISTRICTS_BY_CITY,
  MAP_PICKER_LISTINGS,
  filterListingsByBounds,
  filterListingsByLocation,
  filterListingsByQuery,
  tryMatchCityByCoordinates,
} from './data/mapPickerListings';
import { formatMapPickerPriceForDisplay } from './utils/mapPickerPriceDisplay';
import { parseMapPickerCoordinates } from './utils/mapPickerCoordinates';
type Props = NativeStackScreenProps<HomeStackParamList, 'CategoryFiltersMapPicker'>;

/** Без params навигация падает; при открытии без аргумента (deep link, тест) — разумные значения по умолчанию. */
const DEFAULT_MAP_PICKER_PARAMS: CategoryFiltersMapPickerRouteParams = {
  source: 'webview',
};

const VIEWPORT_DEBOUNCE_MS = 420;
const NEAREST_OPTIONS: ReadonlyArray<PinNearestLimit> = [3, 5, 7, 8];
const mapPickerLogger = new ConsoleLogger({
  debugEnabled: __DEV__,
  prefix: '[CategoryFiltersMapPicker]',
});

function boundsAroundCoordinate(coordinate: MapLatLng, delta = 0.35): MapLatLngBounds {
  return {
    northEast: {
      latitude: coordinate.latitude + delta,
      longitude: coordinate.longitude + delta,
    },
    southWest: {
      latitude: coordinate.latitude - delta,
      longitude: coordinate.longitude - delta,
    },
  };
}

function resolveListingIdsForPinId(
  pinId: string,
  byPinId: Record<string, ReadonlyArray<string>>
): string[] {
  const direct = byPinId[pinId];
  if (direct && direct.length > 0) {
    return [...direct];
  }
  const fallback = pinId
    .split('-')
    .flatMap((chunk) => {
      const ids = byPinId[chunk];
      return ids && ids.length > 0 ? ids : [chunk];
    })
    .filter(Boolean);
  return Array.from(new Set(fallback));
}

export function CategoryFiltersMapPickerScreen({ navigation, route }: Props) {
  const { i18n } = useLingui();
  const { hideBottomTabs, showBottomTabs } = useBottomTabsVisibility();
  const params = route.params ?? DEFAULT_MAP_PICKER_PARAMS;
  const browseOnly = params.browseOnly === true;
  const hideCoordinateFields = params.hideCoordinateFields === true;
  const hideAddressField = params.hideAddressField === true;
  const hideTopBarFilter = params.hideTopBarFilter === true;
  const useNativeMap = resolveUseNativeMap({
    source: params.source,
  });
  const initialCity = params.cityLabel?.trim() ?? MAP_PICKER_CITIES[0] ?? '';
  const initialCityBounds = MAP_PICKER_CITY_VIEW_BOUNDS[initialCity];
  const initialMapCenter = initialCityBounds
    ? centerOfBounds(initialCityBounds)
    : { latitude: MAP_PICKER_DEFAULT_LAT, longitude: MAP_PICKER_DEFAULT_LNG };
  const [lat, setLat] = useState(
    params.initialLat == null ? String(initialMapCenter.latitude) : String(params.initialLat)
  );
  const [lng, setLng] = useState(
    params.initialLng == null ? String(initialMapCenter.longitude) : String(params.initialLng)
  );
  const [address, setAddress] = useState(params.initialAddress ?? (initialCityBounds ? initialCity : ''));
  const [selectedCity, setSelectedCity] = useState(initialCity);
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const mapFocusTokenRef = useRef(0);
  const markerSyncTokenRef = useRef(0);
  const cityFitTokenRef = useRef(0);
  const [mapFocusPulse, setMapFocusPulse] = useState<MapFocusPulse | null>(null);
  const [mapMarkerSyncPulse, setMapMarkerSyncPulse] = useState<MapMarkerSyncPulse | null>(null);
  const [mapRegionFitPulse, setMapRegionFitPulse] = useState<MapRegionFitPulse | null>(null);
  const [zoomAnchor, setZoomAnchor] = useState<{ latitude: number; longitude: number } | null>(null);
  const [committedBounds, setCommittedBounds] = useState<MapLatLngBounds | null>(null);
  const [lastViewportCenter, setLastViewportCenter] = useState<MapLatLng | null>(null);
  const [lastMyLocation, setLastMyLocation] = useState<MapLatLng | null>(null);
  const [nearestLimit, setNearestLimit] = useState<PinNearestLimit>(3);
  const boundsDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [exploreSearchQuery, setExploreSearchQuery] = useState('');
  const [citySearchQuery, setCitySearchQuery] = useState('');
  const [mapTopBarQuery, setMapTopBarQuery] = useState('');
  const [mapTopBarMode, setMapTopBarMode] = useState<MapPinFlowMode>('pick-by-pin');
  const [mapSearchStage, setMapSearchStage] = useState<MapPinSearchStage>('idle');
  const lastTopBarSubmitRef = useRef<{ stage: MapPinSearchStage; normalizedQuery: string } | null>(null);
  const [resolvedCityBounds, setResolvedCityBounds] = useState<MapLatLngBounds | null>(null);
  const [mapModeModalVisible, setMapModeModalVisible] = useState(false);
  const mapServiceRef = useRef<MapService | null>(null);
  if (!mapServiceRef.current) {
    mapServiceRef.current = createMapService({
      debugScreen: 'CategoryFiltersMapPicker',
      debugEngineKind: 'react-native-yamap-plus',
    });
  }
  const mapService = mapServiceRef.current;
  const mapFabricState = useSyncExternalStore(mapService.subscribe, mapService.getState, mapService.getState);
  const { markerCardStack } = mapFabricState;

  useFocusEffect(
    useCallback(() => {
      hideBottomTabs();
      return () => showBottomTabs();
    }, [hideBottomTabs, showBottomTabs])
  );

  useEffect(() => {
    return () => {
      if (boundsDebounceRef.current) {
        clearTimeout(boundsDebounceRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!__DEV__) return;
    mapPickerLogger.info('map.engine', {
      requestedSource: params.source,
      useNativeMap,
    });
  }, [params.source, useNativeMap]);

  useEffect(() => {
    const bounds = MAP_PICKER_CITY_VIEW_BOUNDS[selectedCity];
    if (!bounds) return;
    cityFitTokenRef.current += 1;
    setMapRegionFitPulse({ token: cityFitTokenRef.current, bounds });
  }, [selectedCity]);

  const vm = useMemo(
    () => ({
      pickPointLabel: i18n._(t`Перейти в центр города`),
      selectedPointAccessibilityFallback: i18n._(t`Выбранная точка на карте`),
      myLocationLabel: i18n._(t`Моё местоположение`),
      saveLabel: browseOnly ? i18n._(t`Готово`) : i18n._(t`Сохранить точку`),
      cancelLabel: i18n._(t`Отмена`),
      zoomInLabel: i18n._(t`Приблизить карту`),
      zoomOutLabel: i18n._(t`Отдалить карту`),
      exploreSearchPlaceholder: i18n._(t`Поиск по объявлениям`),
      citySearchPlaceholder: i18n._(t`Поиск города`),
      citySearchApplyLabel: i18n._(t`Найти`),
      exploreExpandHint: i18n._(t`Нажмите, чтобы развернуть`),
      districtPlaceholder: i18n._(t`Район`),
      cityModalTitle: i18n._(t`Населённый пункт`),
      districtModalTitle: i18n._(t`Район`),
      locationModalCloseLabel: i18n._(t`Закрыть`),
      coordinateLatLabel: i18n._(t`Широта`),
      coordinateLngLabel: i18n._(t`Долгота`),
      coordinateAddressLabel: i18n._(t`Адрес`),
      mapModeModalTitle: i18n._(t`Режим поиска`),
      mapModeSearchByAddressLabel: i18n._(t`Поиск по адресу`),
      mapModePickByPinLabel: i18n._(t`Найти по пину`),
      mapModeMyLocationLabel: i18n._(t`Местоположение`),
      mapTopBarSearchPlaceholder: i18n._(t`Введите населённый пункт`),
      mapTopBarFilterAccessibilityLabel: i18n._(t`Фильтрация режима карты`),
      mapCardNoPhotoLabel: i18n._(t`Нет фото`),
      mapCardCallLabel: i18n._(t`Позвонить`),
      mapCardChatLabel: i18n._(t`Написать`),
      mapCardFallbackTitle: i18n._(t`Объявления в этой области`),
      mapCardFallbackAddressLine: i18n._(t`Выберите метку на карте, чтобы посмотреть карточку`),
      mapInteractionHint: useNativeMap
        ? i18n._(t`Точку на карте можно сменить тапом по карте.`)
        : undefined,
      pickedPointLabelPrefix: i18n._(t`Точка`),
    }),
    [browseOnly, i18n, useNativeMap]
  );

  const mapProviderHint = useMemo(() => {
    const parts: string[] = [];
    if (Platform.OS === 'ios' && !useNativeMap) {
      parts.push(i18n._(t`Карта: fallback runtime`));
    }
    if (shouldShowFallbackMapHint({ requestedSource: params.source, useNativeMapActual: useNativeMap })) {
      parts.push(i18n._(t`Показана запасная карта.`));
    }
    return parts.length > 0 ? parts.join('\n') : undefined;
  }, [i18n, params.source, useNativeMap]);

  const bumpMarkerCamera = useCallback((latitude: number, longitude: number) => {
    markerSyncTokenRef.current += 1;
    setMapMarkerSyncPulse({
      token: markerSyncTokenRef.current,
      lat: latitude,
      lng: longitude,
    });
  }, []);

  const onViewportBoundsCommit = useCallback((bounds: MapLatLngBounds) => {
    if (boundsDebounceRef.current) {
      clearTimeout(boundsDebounceRef.current);
    }
    boundsDebounceRef.current = setTimeout(() => {
      setCommittedBounds(bounds);
      setLastViewportCenter(centerOfBounds(bounds));
      mapService.dispatchPinEvent({ type: 'SET_VIEWPORT', bounds });
      boundsDebounceRef.current = null;
    }, VIEWPORT_DEBOUNCE_MS);
  }, [mapService]);

  const listingsAfterLocation = useMemo(
    () => filterListingsByLocation(selectedCity, selectedDistrict, MAP_PICKER_LISTINGS),
    [selectedCity, selectedDistrict]
  );

  const filteredByBounds = useMemo(
    () => filterListingsByBounds(committedBounds, listingsAfterLocation),
    [committedBounds, listingsAfterLocation]
  );

  const exploreListings = useMemo(
    () => filterListingsByQuery(exploreSearchQuery, filteredByBounds),
    [exploreSearchQuery, filteredByBounds]
  );

  const exploreListingsDisplay = useMemo(
    () =>
      exploreListings.map((x) => ({
        ...x,
        priceLabel: formatMapPickerPriceForDisplay(x),
      })),
    [exploreListings]
  );

  const exploreListingById = useMemo(
    () => new Map(exploreListingsDisplay.map((item) => [item.id, item])),
    [exploreListingsDisplay]
  );

  const recommendationPinDataset = useMemo(
    () =>
      buildRecommendationPinDataset(
        exploreListingsDisplay.map((item) => ({
          id: item.id,
          latitude: item.latitude,
          longitude: item.longitude,
          priceLabel: item.priceLabel,
          currencySymbol: item.currencySymbol,
        }))
      ),
    [exploreListingsDisplay]
  );

  useEffect(() => {
    mapService.patchMarkerCardStack((previous) => {
      if (!previous.markerId) {
        return previous;
      }
      const itemIds = resolveListingIdsForPinId(previous.markerId, recommendationPinDataset.byPinId);
      const sourceItems = itemIds
        .map((id) => exploreListingById.get(id))
        .filter((item): item is NonNullable<typeof item> => Boolean(item))
        .map((item) => ({
          id: item.id,
          title: item.title,
          priceLabel: item.priceLabel,
          address: item.address,
          city: item.city,
          district: item.district,
          mediaUrls: [],
          details: '',
          isFavorite: false,
        }));
      if (sourceItems.length === 0) {
        return createInitialMarkerCardStackVm();
      }
      return buildMarkerCardStackVm({
        markerId: previous.markerId,
        sourceItems,
        previous,
      });
    });
  }, [exploreListingById, recommendationPinDataset.byPinId, mapService]);

  useEffect(() => {
    mapService.dispatchPinEvent({ type: 'SET_SOURCE_PINS', pins: recommendationPinDataset.pins });
  }, [recommendationPinDataset.pins, mapService]);

  useEffect(() => {
    if (!__DEV__) {
      return;
    }
    if (recommendationPinDataset.dropped.length === 0) {
      return;
    }
    const droppedByReason = recommendationPinDataset.dropped.reduce<Record<string, number>>((acc, item) => {
      acc[item.reason] = (acc[item.reason] ?? 0) + 1;
      return acc;
    }, {});
    mapPickerLogger.info('recommendation.pins.dropped', {
      total: recommendationPinDataset.dropped.length,
      byReason: droppedByReason,
    });
  }, [recommendationPinDataset.dropped]);

  const listingPins = useMemo(() => getClusteredVisiblePins(mapFabricState), [mapFabricState]);

  const exploreTitle = useMemo(() => {
    const n = exploreListingsDisplay.length;
    return i18n._(t`На карте в области`) + `: ${n}`;
  }, [exploreListingsDisplay.length, i18n]);

  const exploreOpenPillLabel = useMemo(() => {
    const n = exploreListingsDisplay.length;
    return `${i18n._(t`Объявления`)} · ${n}`;
  }, [exploreListingsDisplay.length, i18n]);

  const cityOptions = useMemo(() => [...MAP_PICKER_CITIES], []);

  const districtOptions = useMemo(() => {
    const list = MAP_PICKER_DISTRICTS_BY_CITY[selectedCity];
    return list ? [...list] : ['Все районы'];
  }, [selectedCity]);

  const onPickCity = useCallback(
    (city: string) => {
      setSelectedCity(city);
      setSelectedDistrict('');
    },
    []
  );

  const onPickDistrict = useCallback((district: string) => {
    setSelectedDistrict(district);
  }, []);

  const mapFallbackCenter = useMemo(() => {
    const b = MAP_PICKER_CITY_VIEW_BOUNDS[selectedCity];
    if (b) return centerOfBounds(b);
    return { latitude: MAP_PICKER_DEFAULT_LAT, longitude: MAP_PICKER_DEFAULT_LNG };
  }, [selectedCity]);

  const onPickCityCenter = useCallback(() => {
    const b = MAP_PICKER_CITY_VIEW_BOUNDS[selectedCity];
    if (!b) return;
    const c = centerOfBounds(b);
    setLat(c.latitude.toFixed(6));
    setLng(c.longitude.toFixed(6));
    setAddress(selectedCity);
    bumpMarkerCamera(c.latitude, c.longitude);
  }, [bumpMarkerCamera, selectedCity]);

  const activeFiltersCount = params.activeFiltersCount ?? 0;

  const geocodePort = useMemo<MapGeocodePort>(
    () => ({
      searchByText: async (query, options) => {
        const q = normalizeMapSearchQuery(query);
        if (!q) return [];
        const scope = options?.scope ?? 'city';
        const candidates = Object.entries(MAP_PICKER_CITY_VIEW_BOUNDS)
          .filter(([city]) => normalizeMapSearchQuery(city).includes(q))
          .map(([city, bounds]) => {
            const center = bounds
              ? centerOfBounds(bounds)
              : { latitude: MAP_PICKER_DEFAULT_LAT, longitude: MAP_PICKER_DEFAULT_LNG };
            return {
              id: city,
              title: city,
              latitude: center.latitude,
              longitude: center.longitude,
              precision: scope === 'city' ? ('city' as const) : ('house' as const),
            };
          });
        if (candidates.length === 0 && (q.includes('ташкент') || q.includes('tashkent'))) {
          candidates.push({
            id: 'tashkent-fallback',
            title: scope === 'city' ? 'Ташкент' : 'Ташкент, Амир Темур',
            latitude: 41.3111,
            longitude: 69.2797,
            precision: scope === 'city' ? 'city' : 'house',
          });
        }
        try {
          const providerResults = await Location.geocodeAsync(query);
          const byProvider = providerResults.map((item, index) => {
            const latitude = Number(item.latitude);
            const longitude = Number(item.longitude);
            const rawItem = item as { city?: string; street?: string; name?: string };
            const city = String(rawItem.city ?? '').trim();
            const street = String(rawItem.street ?? '').trim();
            const name = String(rawItem.name ?? '').trim();
            const titleParts = scope === 'city' ? [city || query] : [city, street, name];
            return {
              id: `provider-${index}-${latitude}-${longitude}`,
              title: titleParts.filter(Boolean).join(', ') || query.trim(),
              subtitle: city || undefined,
              latitude,
              longitude,
              precision: scope === 'city' ? ('city' as const) : ('house' as const),
            };
          });
          if (options?.nearBounds) {
            return byProvider
              .filter((x) => isCoordinateInBounds(x.latitude, x.longitude, options.nearBounds!))
              .slice(0, options?.limit ?? 5);
          }
          if (byProvider.length > 0) {
            return byProvider.slice(0, options?.limit ?? 5);
          }
        } catch {
          // Ignore provider geocode failure and use local fallback candidates.
        }
        return candidates.slice(0, options?.limit ?? 5);
      },
      reverseByCoordinate: async (latitude, longitude) => {
        const parts = await resolveAddressFromLatLng(latitude, longitude, {
          acceptLanguage: 'ru',
          localHeuristic: tryMatchCityByCoordinates,
          coordinateFallbackPointLabel: i18n._(t`Точка`),
        });
        return toMapReverseGeocodeResult(parts);
      },
    }),
    [i18n, i18n.locale]
  );

  const runAddressSearch = useCallback(
    async (query: string) => {
      const validated = validateAddressSearchQuery(query);
      if (!validated.ok) {
        const message =
          validated.errorKey === 'too_long'
            ? i18n._(t`Запрос слишком длинный. Сократите до 512 символов.`)
            : i18n._(t`Введите текст для поиска.`);
        Alert.alert(i18n._(t`Поиск`), message);
        return;
      }
      const normalizedInputQuery = validated.normalized;
      const nextCheckpoint = {
        stage: mapSearchStage,
        normalizedQuery: normalizedInputQuery,
      };
      if (shouldSkipMapTopBarSubmit(lastTopBarSubmitRef.current, nextCheckpoint)) {
        return;
      }

      if (mapSearchStage === 'idle') {
        const cityQuery = query.split(',')[0]?.trim() ?? query.trim();
        const cityCandidates = await geocodePort.searchByText(cityQuery, { limit: 5, scope: 'city' });
        const cityCandidate = resolveDeterministicGeocodeCandidate({
          candidates: cityCandidates,
          normalizedQuery: normalizeMapSearchQuery(cityQuery),
        });
        if (!cityCandidate) {
          Alert.alert(i18n._(t`Поиск`), i18n._(t`Ничего не найдено. Уточните запрос.`));
          return;
        }
        if (cityCandidates.length > 1 && __DEV__) {
          mapPickerLogger.info('map.topbar.city_disambiguated', {
            query: cityQuery,
            candidatesCount: cityCandidates.length,
            selectedCandidateId: cityCandidate.id,
            selectedCandidateTitle: cityCandidate.title,
          });
        }
        lastTopBarSubmitRef.current = nextCheckpoint;
        const cityFlow = applySearchCandidate(cityCandidate);
        const cityBounds =
          MAP_PICKER_CITY_VIEW_BOUNDS[cityCandidate.title] ?? boundsAroundCoordinate(cityFlow.coordinate);
        setResolvedCityBounds(cityBounds);
        setMapSearchStage('city-resolved');
        setSelectedCity(cityCandidate.title);
        setSelectedDistrict('');
        setLat(cityFlow.coordinate.latitude.toFixed(6));
        setLng(cityFlow.coordinate.longitude.toFixed(6));
        setAddress(cityFlow.addressLabel);
        bumpMarkerCamera(cityFlow.coordinate.latitude, cityFlow.coordinate.longitude);
        mapService.dispatchPinEvent({
          type: 'SEARCH_BY_COORDINATE',
          latitude: cityFlow.coordinate.latitude,
          longitude: cityFlow.coordinate.longitude,
        });
        return;
      }

      const normalizedQuery = query.trim();
      const queryWithCity =
        normalizedQuery.length > 0 && selectedCity.trim().length > 0
          ? `${selectedCity}, ${normalizedQuery}`
          : normalizedQuery;
      const addressCandidates = await geocodePort.searchByText(queryWithCity, {
        limit: 5,
        scope: 'address',
        nearBounds: resolvedCityBounds ?? undefined,
      });
      const addressCandidate = resolveDeterministicGeocodeCandidate({
        candidates: addressCandidates,
        normalizedQuery: normalizeMapSearchQuery(queryWithCity),
      });
      if (!addressCandidate) {
        Alert.alert(i18n._(t`Поиск`), i18n._(t`Ничего не найдено. Уточните запрос.`));
        return;
      }
      lastTopBarSubmitRef.current = nextCheckpoint;
      const addressFlow = applySearchCandidate(addressCandidate);
      setMapSearchStage('address-resolved');
      setLat(addressFlow.coordinate.latitude.toFixed(6));
      setLng(addressFlow.coordinate.longitude.toFixed(6));
      setAddress(addressFlow.addressLabel);
      bumpMarkerCamera(addressFlow.coordinate.latitude, addressFlow.coordinate.longitude);
      mapService.dispatchPinEvent({
        type: 'SEARCH_BY_COORDINATE',
        latitude: addressFlow.coordinate.latitude,
        longitude: addressFlow.coordinate.longitude,
      });
    },
    [
      bumpMarkerCamera,
      geocodePort,
      i18n,
      mapSearchStage,
      resolvedCityBounds,
      selectedCity,
      mapService,
    ]
  );

  const onApplyCitySearch = useCallback(async () => {
    await runAddressSearch(citySearchQuery);
  }, [citySearchQuery, runAddressSearch]);

  const onMyLocationPress = useCallback(async () => {
    if (mapTopBarMode !== 'my-location') {
      setMapTopBarMode('my-location');
    }
    const r = await requestUserGeolocation();
    if (!r.ok) {
      const message =
        r.reason === 'permission_denied'
          ? i18n._(t`Разрешите доступ к геолокации в настройках устройства.`)
          : r.reason === 'service_disabled'
            ? i18n._(t`Включите службы геолокации.`)
            : i18n._(t`Не удалось определить координаты. Попробуйте ещё раз.`);
      Alert.alert(i18n._(t`Геолокация`), message);
      return;
    }
    const reverse = await geocodePort.reverseByCoordinate(r.latitude, r.longitude);
    const flow = applyMyLocationCoordinate(
      { latitude: r.latitude, longitude: r.longitude },
      reverse
    );
    setZoomAnchor(flow.coordinate);
    setLastMyLocation(flow.coordinate);
    mapService.dispatchPinEvent({
      type: 'SEARCH_BY_COORDINATE',
      latitude: flow.coordinate.latitude,
      longitude: flow.coordinate.longitude,
    });
    setLat(flow.coordinate.latitude.toFixed(6));
    setLng(flow.coordinate.longitude.toFixed(6));
    setAddress(flow.addressLabel);
    const inferredCity = tryMatchCityByCoordinates(flow.coordinate.latitude, flow.coordinate.longitude);
    if (inferredCity) {
      setSelectedCity(inferredCity);
      setSelectedDistrict('');
      return;
    }
    mapFocusTokenRef.current += 1;
    setMapFocusPulse({
      token: mapFocusTokenRef.current,
      lat: flow.coordinate.latitude,
      lng: flow.coordinate.longitude,
    });
  }, [geocodePort, i18n, mapTopBarMode, mapService]);

  const onChangeNearestLimit = useCallback(
    (limit: PinNearestLimit) => {
      setNearestLimit(limit);
      const origin = lastMyLocation ?? lastViewportCenter;
      if (!origin) {
        return;
      }
      mapService.dispatchPinEvent({
        type: 'AUTOFOCUS_NEAREST',
        origin,
        limit,
      });
    },
    [lastMyLocation, lastViewportCenter, mapService]
  );

  const onFocusNextPin = useCallback(() => {
    mapService.dispatchPinEvent({ type: 'FOCUS_NEXT' });
  }, [mapService]);

  const onFocusPrevPin = useCallback(() => {
    mapService.dispatchPinEvent({ type: 'FOCUS_PREV' });
  }, [mapService]);

  const onSelectListingPin = useCallback(
    (pinId: string) => {
      mapService.dispatchPinEvent({ type: 'SELECT_PIN', pinId });
      mapService.patchMarkerCardStack((previous) => {
        const itemIds = resolveListingIdsForPinId(pinId, recommendationPinDataset.byPinId);
        const sourceItems = itemIds
          .map((id) => exploreListingById.get(id))
          .filter((item): item is NonNullable<typeof item> => Boolean(item))
          .map((item) => ({
            id: item.id,
            title: item.title,
            priceLabel: item.priceLabel,
            address: item.address,
            city: item.city,
            district: item.district,
            mediaUrls: [],
            details: '',
            isFavorite: false,
          }));
        const stackWithItems = buildMarkerCardStackVm({
          markerId: pinId,
          sourceItems,
          previous,
        });
        return reduceMarkerCardStackVm(stackWithItems, { type: 'MARKER_PRESSED', markerId: pinId });
      });
    },
    [exploreListingById, recommendationPinDataset.byPinId, mapService]
  );

  const onMarkerCardIndexChange = useCallback((index: number) => {
    mapService.dispatchMarkerCardEvent({ type: 'CARD_INDEX_CHANGED', index });
  }, [mapService]);

  const onTopBarSubmitQuery = useCallback(async () => {
    if (mapTopBarMode !== 'search-by-address') {
      return;
    }
    await runAddressSearch(mapTopBarQuery);
  }, [mapTopBarMode, mapTopBarQuery, runAddressSearch]);

  const onTopBarPressBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const onSelectMapMode = useCallback(
    (mode: MapPinFlowMode) => {
      setMapTopBarMode(mode);
      setMapModeModalVisible(false);
      if (mode === 'search-by-address' && mapSearchStage === 'address-resolved') {
        setMapSearchStage('city-resolved');
      }
      if (mode === 'my-location') {
        void onMyLocationPress();
      }
    },
    [mapSearchStage, onMyLocationPress]
  );

  const onPickPreset = useCallback(
    (nextLat: string, nextLng: string, nextAddress: string) => {
      setLat(nextLat);
      setLng(nextLng);
      setAddress(nextAddress);
      const la = Number(nextLat);
      const ln = Number(nextLng);
      if (Number.isFinite(la) && Number.isFinite(ln)) {
        void geocodePort.reverseByCoordinate(la, ln).then((reverse) => {
          const flow = applyMapTapCoordinate({ latitude: la, longitude: ln }, reverse);
          setAddress(flow.addressLabel);
        });
        bumpMarkerCamera(la, ln);
        mapService.dispatchPinEvent({
          type: 'SEARCH_BY_COORDINATE',
          latitude: la,
          longitude: ln,
        });
        mapService.dispatchMarkerCardEvent({ type: 'MAP_PRESSED' });
      }
    },
    [bumpMarkerCamera, geocodePort, mapService]
  );

  const onChangeLat = useCallback((v: string) => setLat(v), []);
  const onChangeLng = useCallback((v: string) => setLng(v), []);
  const onChangeAddress = useCallback((v: string) => setAddress(v), []);

  const onBlurCoordinateFields = useCallback(() => {
    const parsed = parseMapPickerCoordinates(lat, lng);
    if (parsed.ok) {
      bumpMarkerCamera(parsed.latitude, parsed.longitude);
    }
  }, [bumpMarkerCamera, lat, lng]);

  const topBarInputValue = useMemo(
    () =>
      resolveMapTopBarInputValue({
        mode: mapTopBarMode,
        searchQuery: mapTopBarQuery,
        resolvedAddress: address,
        coordinate: {
          latitude: Number.parseFloat(lat) || mapFallbackCenter.latitude,
          longitude: Number.parseFloat(lng) || mapFallbackCenter.longitude,
        },
        fallbackPrefix: vm.pickedPointLabelPrefix,
      }),
    [address, lat, lng, mapFallbackCenter.latitude, mapFallbackCenter.longitude, mapTopBarMode, mapTopBarQuery, vm.pickedPointLabelPrefix]
  );

  return (
    <CategoryFiltersMapPickerView
      vm={vm}
      topBarCityLabel={selectedCity}
      topBarDistrictLabel={selectedDistrict}
      topBarActiveFiltersCount={activeFiltersCount}
      topBarBackAccessibilityLabel={i18n._(t`Назад`)}
      topBarInputValue={topBarInputValue}
      topBarInputPlaceholder={vm.mapTopBarSearchPlaceholder}
      topBarInputEditable={mapTopBarMode === 'search-by-address'}
      topBarActiveMode={mapTopBarMode}
      topBarSearchStage={mapSearchStage}
      topBarFilterAccessibilityLabel={vm.mapTopBarFilterAccessibilityLabel}
      onTopBarChangeQuery={setMapTopBarQuery}
      onTopBarSubmitQuery={onTopBarSubmitQuery}
      onTopBarPressBack={onTopBarPressBack}
      onTopBarPressFilters={() => setMapModeModalVisible(true)}
      hideTopBarFilter={hideTopBarFilter}
      mapModeModalVisible={mapModeModalVisible}
      onCloseMapModeModal={() => setMapModeModalVisible(false)}
      onSelectMapMode={onSelectMapMode}
      citySearchQuery={citySearchQuery}
      citySearchPlaceholder={vm.citySearchPlaceholder}
      citySearchApplyLabel={vm.citySearchApplyLabel}
      onChangeCitySearchQuery={setCitySearchQuery}
      onApplyCitySearch={onApplyCitySearch}
      cityOptions={cityOptions}
      districtOptions={districtOptions}
      onPickCity={onPickCity}
      onPickDistrict={onPickDistrict}
      lat={lat}
      lng={lng}
      address={address}
      mapFallbackCenter={mapFallbackCenter}
      mapFocusPulse={mapFocusPulse}
      mapMarkerSyncPulse={mapMarkerSyncPulse}
      mapRegionFitPulse={mapRegionFitPulse}
      mapProviderHint={mapProviderHint}
      onMyLocationPress={onMyLocationPress}
      zoomAnchor={zoomAnchor}
      hideCoordinateFields={hideCoordinateFields}
      hideAddressField={hideAddressField}
      onChangeLat={onChangeLat}
      onChangeLng={onChangeLng}
      onChangeAddress={onChangeAddress}
      onBlurCoordinateFields={onBlurCoordinateFields}
      onPickPreset={onPickPreset}
      onPickCityCenter={onPickCityCenter}
      onViewportBoundsCommit={onViewportBoundsCommit}
      exploreTitle={exploreTitle}
      exploreOpenPillLabel={exploreOpenPillLabel}
      nearestLimit={nearestLimit}
      nearestOptions={NEAREST_OPTIONS}
      onChangeNearestLimit={onChangeNearestLimit}
      exploreListings={exploreListingsDisplay}
      exploreSearchQuery={exploreSearchQuery}
      onChangeExploreSearchQuery={setExploreSearchQuery}
      focusedListingPinId={mapFabricState.focusedPinId}
      onFocusNextPin={onFocusNextPin}
      onFocusPrevPin={onFocusPrevPin}
      onSelectListingPin={onSelectListingPin}
      listingPins={listingPins}
      markerCardStack={markerCardStack}
      onMarkerCardIndexChange={onMarkerCardIndexChange}
      onSave={() => {
        const parsedCoordinates = parseMapPickerCoordinates(lat, lng);
        if (!parsedCoordinates.ok) {
          Alert.alert(
            i18n._(t`Координаты`),
            i18n._(t`Введите корректные координаты: широта от -90 до 90 и долгота от -180 до 180.`)
          );
          return;
        }
        const pickedSource = resolvePickedMapSource({ useNativeMapActual: useNativeMap });
        const payload = {
          lat: parsedCoordinates.latitude,
          lng: parsedCoordinates.longitude,
          address,
        };
        if (browseOnly) {
          if (params.browseReturnItemId) {
            if (__DEV__) {
              mapPickerLogger.info('browse.return_to_details', {
                itemId: params.browseReturnItemId,
              });
            }
            navigateToDetailsFromHomeStack({
              itemId: params.browseReturnItemId,
              title: params.browseReturnTitle,
              mapPickerBrowseResult: payload,
            });
            return;
          }
          navigation.goBack();
          return;
        }
        navigation.navigate(APP_ROUTER.CategoryFilters, {
          pickedMap: {
            ...payload,
            source: pickedSource,
          },
        });
      }}
      onCancel={() => navigation.goBack()}
    />
  );
}
