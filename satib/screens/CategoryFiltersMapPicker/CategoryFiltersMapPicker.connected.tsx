import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useFocusEffect } from '@react-navigation/native';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Alert, Platform } from 'react-native';
import YaMap from 'react-native-yamap';
import type { AppStackParamList, CategoryFiltersMapPickerRouteParams } from '@/navigation/types';
import { APP_ROUTER } from '@/constants/ROUTER';
import { ConsoleLogger } from '@/core/logger';
import { centerOfBounds, type MapLatLngBounds } from '@/core/maps/fabric';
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
  resolveUseYandexMap,
  shouldWarnYandexUnavailable,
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

type Props = NativeStackScreenProps<AppStackParamList, 'CategoryFiltersMapPicker'>;
let isYandexMapInitialized = false;

/** Без params навигация падает; при открытии без аргумента (deep link, тест) — разумные значения по умолчанию. */
const DEFAULT_MAP_PICKER_PARAMS: CategoryFiltersMapPickerRouteParams = {
  source: 'yandex',
};

const VIEWPORT_DEBOUNCE_MS = 420;
const mapPickerLogger = new ConsoleLogger({
  debugEnabled: __DEV__,
  prefix: '[CategoryFiltersMapPicker]',
});

export function CategoryFiltersMapPickerScreen({ navigation, route }: Props) {
  const { i18n } = useLingui();
  const { hideBottomTabs, showBottomTabs } = useBottomTabsVisibility();
  const params = route.params ?? DEFAULT_MAP_PICKER_PARAMS;
  const browseOnly = params.browseOnly === true;
  const hideCoordinateFields = params.hideCoordinateFields === true;
  const hideAddressField = params.hideAddressField === true;
  const yandexMapApiKey = process.env.EXPO_PUBLIC_YANDEX_MAPKIT_API_KEY ?? '';
  const yandexApiKeyTrimmed = yandexMapApiKey.trim();
  const useYandexMap = resolveUseYandexMap({
    source: params.source,
    yandexApiKeyTrimmed,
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
  const boundsDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [exploreSearchQuery, setExploreSearchQuery] = useState('');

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
    if (!useYandexMap || isYandexMapInitialized) return;
    isYandexMapInitialized = true;
    void YaMap.init(yandexApiKeyTrimmed);
  }, [useYandexMap, yandexApiKeyTrimmed]);

  useEffect(() => {
    if (!__DEV__) return;
    mapPickerLogger.info('map.engine', {
      requestedSource: params.source,
      useYandexMap,
    });
  }, [params.source, useYandexMap]);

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
      exploreExpandHint: i18n._(t`Нажмите, чтобы развернуть`),
      districtPlaceholder: i18n._(t`Район`),
      cityModalTitle: i18n._(t`Населённый пункт`),
      districtModalTitle: i18n._(t`Район`),
      locationModalCloseLabel: i18n._(t`Закрыть`),
      coordinateLatLabel: i18n._(t`Широта`),
      coordinateLngLabel: i18n._(t`Долгота`),
      coordinateAddressLabel: i18n._(t`Адрес`),
      mapInteractionHint: useYandexMap
        ? i18n._(t`Точку на карте можно сменить тапом по карте.`)
        : undefined,
    }),
    [browseOnly, i18n, useYandexMap]
  );

  const mapProviderHint = useMemo(() => {
    const parts: string[] = [];
    if (Platform.OS === 'ios' && !useYandexMap) {
      parts.push(i18n._(t`Карта: Apple MapKit (react-native-maps)`));
    }
    if (
      shouldWarnYandexUnavailable({
        requestedSource: params.source,
        useYandexMapActual: useYandexMap,
      })
    ) {
      parts.push(i18n._(t`Яндекс.Карты недоступны без ключа — показана запасная карта.`));
    }
    return parts.length > 0 ? parts.join('\n') : undefined;
  }, [i18n, params.source, useYandexMap]);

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
      boundsDebounceRef.current = null;
    }, VIEWPORT_DEBOUNCE_MS);
  }, []);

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

  const listingPins = useMemo(
    () =>
      exploreListingsDisplay.map((x) => ({
        id: x.id,
        latitude: x.latitude,
        longitude: x.longitude,
        priceLabel: x.priceLabel,
        currencySymbol: x.currencySymbol,
      })),
    [exploreListingsDisplay]
  );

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

  const onMyLocationPress = useCallback(async () => {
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
    setZoomAnchor({ latitude: r.latitude, longitude: r.longitude });
    setLat(r.latitude.toFixed(6));
    setLng(r.longitude.toFixed(6));
    setAddress(i18n._(t`Моё местоположение`));
    const inferredCity = tryMatchCityByCoordinates(r.latitude, r.longitude);
    if (inferredCity) {
      setSelectedCity(inferredCity);
      setSelectedDistrict('');
      return;
    }
    mapFocusTokenRef.current += 1;
    setMapFocusPulse({
      token: mapFocusTokenRef.current,
      lat: r.latitude,
      lng: r.longitude,
    });
  }, [i18n]);

  const openFilters = useCallback(() => {
    navigation.navigate(APP_ROUTER.CategoryFilters, {});
  }, [navigation]);

  const onPickPreset = useCallback(
    (nextLat: string, nextLng: string, nextAddress: string) => {
      setLat(nextLat);
      setLng(nextLng);
      setAddress(nextAddress);
      const la = Number(nextLat);
      const ln = Number(nextLng);
      if (Number.isFinite(la) && Number.isFinite(ln)) {
        bumpMarkerCamera(la, ln);
      }
    },
    [bumpMarkerCamera]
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

  return (
    <CategoryFiltersMapPickerView
      vm={vm}
      topBarCityLabel={selectedCity}
      topBarDistrictLabel={selectedDistrict}
      topBarActiveFiltersCount={activeFiltersCount}
      topBarBackAccessibilityLabel={i18n._(t`Назад`)}
      onTopBarPressFilters={openFilters}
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
      useYandexMap={useYandexMap}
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
      exploreListings={exploreListingsDisplay}
      exploreSearchQuery={exploreSearchQuery}
      onChangeExploreSearchQuery={setExploreSearchQuery}
      listingPins={listingPins}
      onSave={() => {
        const parsedCoordinates = parseMapPickerCoordinates(lat, lng);
        if (!parsedCoordinates.ok) {
          Alert.alert(
            i18n._(t`Координаты`),
            i18n._(t`Введите корректные координаты: широта от -90 до 90 и долгота от -180 до 180.`)
          );
          return;
        }
        const pickedSource = resolvePickedMapSource({ useYandexMapActual: useYandexMap });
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
            navigation.navigate(APP_ROUTER.Details, {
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
