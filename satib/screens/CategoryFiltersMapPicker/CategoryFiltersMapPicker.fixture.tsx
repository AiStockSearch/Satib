/* eslint-disable lingui/no-unlocalized-strings */
import React, { useMemo, useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import type { MapLatLngBounds, MapPinFlowMode, MapPinSearchStage } from '@/core/maps/fabric';
import { centerOfBounds } from '@/core/maps/fabric';
import { createInitialMarkerCardStackVm, type MapMarkerCardStackVm } from '@/core/maps/fabric';
import { LinguiProvider } from '@/i18n/LinguiProvider';
import { AppRestyleProvider } from '@/theme';
import {
  MAP_PICKER_CITIES,
  MAP_PICKER_CITY_VIEW_BOUNDS,
  MAP_PICKER_DISTRICTS_BY_CITY,
  MAP_PICKER_LISTINGS,
  filterListingsByBounds,
  filterListingsByLocation,
} from './data/mapPickerListings';
import { formatMapPickerPriceForDisplay } from './utils/mapPickerPriceDisplay';
import { CategoryFiltersMapPickerView } from './CategoryFiltersMapPicker.screen';

const vmBase = {
  pickPointLabel: 'Перейти в центр города',
  myLocationLabel: 'Моё местоположение',
  saveLabel: 'Сохранить точку',
  cancelLabel: 'Отмена',
  zoomInLabel: 'Приблизить',
  zoomOutLabel: 'Отдалить',
  exploreSearchPlaceholder: 'Поиск',
  citySearchPlaceholder: 'Поиск города',
  citySearchApplyLabel: 'Найти',
  exploreExpandHint: 'Развернуть',
  districtPlaceholder: 'Район',
  cityModalTitle: 'Населённый пункт',
  districtModalTitle: 'Район',
  locationModalCloseLabel: 'Закрыть',
  selectedPointAccessibilityFallback: 'Выбранная точка',
  pickedPointLabelPrefix: 'Точка',
  coordinateLatLabel: 'Широта',
  coordinateLngLabel: 'Долгота',
  coordinateAddressLabel: 'Адрес',
  mapModeModalTitle: 'Режим поиска',
  mapModeSearchByAddressLabel: 'Поиск по адресу',
  mapModePickByPinLabel: 'Найти по пину',
  mapModeMyLocationLabel: 'Местоположение',
  mapTopBarSearchPlaceholder: 'Введите населённый пункт',
  mapTopBarFilterAccessibilityLabel: 'Фильтрация режима карты',
  mapCardNoPhotoLabel: 'Нет фото',
};

const defaultBounds: MapLatLngBounds = {
  northEast: { latitude: 41.35, longitude: 69.32 },
  southWest: { latitude: 41.28, longitude: 69.24 },
};

function WithProviders({ children }: React.PropsWithChildren) {
  return (
    <AppRestyleProvider forcedScheme='light'>
      <SafeAreaProvider>
        <LinguiProvider>{children}</LinguiProvider>
      </SafeAreaProvider>
    </AppRestyleProvider>
  );
}

function Scenario({
  useYandexMap,
  hideCoordinateFields = true,
  initialLat = '',
  initialLng = '',
  initialAddress = '',
  topBarActiveMode = 'search-by-address',
  topBarSearchStage = 'idle',
  topBarInputEditable = true,
  mapModeModalVisible = false,
  markerCardStack = createInitialMarkerCardStackVm(),
}: {
  useYandexMap: boolean;
  hideCoordinateFields?: boolean;
  initialLat?: string;
  initialLng?: string;
  initialAddress?: string;
  topBarActiveMode?: MapPinFlowMode;
  topBarSearchStage?: MapPinSearchStage;
  topBarInputEditable?: boolean;
  mapModeModalVisible?: boolean;
  markerCardStack?: MapMarkerCardStackVm;
}) {
  const vm = useMemo(
    () => ({
      ...vmBase,
      mapInteractionHint: useYandexMap ? 'Точку на карте можно сменить тапом по карте.' : undefined,
    }),
    [useYandexMap]
  );
  const [lat, setLat] = useState(initialLat);
  const [lng, setLng] = useState(initialLng);
  const [address, setAddress] = useState(initialAddress);
  const [query, setQuery] = useState('');
  const [citySearchQuery, setCitySearchQuery] = useState('');
  const [bounds, setBounds] = useState<MapLatLngBounds | null>(defaultBounds);
  const [selectedCity, setSelectedCity] = useState<string>(MAP_PICKER_CITIES[0] ?? '');
  const [selectedDistrict, setSelectedDistrict] = useState('');

  const mapFallbackCenter = useMemo(() => {
    const b = MAP_PICKER_CITY_VIEW_BOUNDS[selectedCity];
    if (!b) return { latitude: 41.3, longitude: 69.28 };
    return centerOfBounds(b);
  }, [selectedCity]);

  const onPickCityCenter = () => {
    const b = MAP_PICKER_CITY_VIEW_BOUNDS[selectedCity];
    if (!b) return;
    const c = centerOfBounds(b);
    setLat(c.latitude.toFixed(6));
    setLng(c.longitude.toFixed(6));
    setAddress(selectedCity);
  };

  const listingsAfterLocation = useMemo(
    () => filterListingsByLocation(selectedCity, selectedDistrict, MAP_PICKER_LISTINGS),
    [selectedCity, selectedDistrict]
  );

  const inBounds = useMemo(
    () => filterListingsByBounds(bounds, listingsAfterLocation),
    [bounds, listingsAfterLocation]
  );

  const exploreListings =
    query.trim().length === 0
      ? inBounds
      : inBounds.filter(
          (x) =>
            x.title.toLowerCase().includes(query.toLowerCase()) ||
            x.address.toLowerCase().includes(query.toLowerCase())
        );

  const exploreListingsDisplay = useMemo(
    () =>
      exploreListings.map((x) => ({
        ...x,
        priceLabel: formatMapPickerPriceForDisplay(x),
      })),
    [exploreListings]
  );

  const listingPins = exploreListingsDisplay.map((x) => ({
    id: x.id,
    latitude: x.latitude,
    longitude: x.longitude,
    priceLabel: x.priceLabel,
    currencySymbol: x.currencySymbol,
  }));

  const districtOptions = MAP_PICKER_DISTRICTS_BY_CITY[selectedCity]
    ? [...MAP_PICKER_DISTRICTS_BY_CITY[selectedCity]]
    : ['Все районы'];

  return (
    <CategoryFiltersMapPickerView
      vm={vm}
      topBarCityLabel={selectedCity}
      topBarDistrictLabel={selectedDistrict}
      topBarActiveFiltersCount={3}
      topBarBackAccessibilityLabel='Назад'
      topBarInputValue={address}
      topBarInputPlaceholder='Введите населённый пункт'
      topBarInputEditable={topBarInputEditable}
      topBarActiveMode={topBarActiveMode}
      topBarSearchStage={topBarSearchStage}
      topBarFilterAccessibilityLabel='Фильтрация режима карты'
      onTopBarChangeQuery={setAddress}
      onTopBarSubmitQuery={() => undefined}
      onTopBarPressBack={() => undefined}
      onTopBarPressFilters={() => undefined}
      mapModeModalVisible={mapModeModalVisible}
      onCloseMapModeModal={() => undefined}
      onSelectMapMode={(_mode) => undefined}
      citySearchQuery={citySearchQuery}
      citySearchPlaceholder='Поиск города'
      citySearchApplyLabel='Найти'
      onChangeCitySearchQuery={setCitySearchQuery}
      onApplyCitySearch={() => undefined}
      cityOptions={[...MAP_PICKER_CITIES]}
      districtOptions={districtOptions}
      onPickCity={(c) => {
        setSelectedCity(c);
        setSelectedDistrict('');
      }}
      onPickDistrict={setSelectedDistrict}
      lat={lat}
      lng={lng}
      address={address}
      mapFallbackCenter={mapFallbackCenter}
      mapFocusPulse={null}
      mapMarkerSyncPulse={null}
      mapRegionFitPulse={null}
      mapProviderHint={undefined}
      onMyLocationPress={() => undefined}
      useYandexMap={useYandexMap}
      zoomAnchor={null}
      hideCoordinateFields={hideCoordinateFields}
      hideAddressField={false}
      onChangeLat={setLat}
      onChangeLng={setLng}
      onChangeAddress={setAddress}
      onBlurCoordinateFields={() => undefined}
      onPickPreset={(nextLat, nextLng, nextAddress) => {
        setLat(nextLat);
        setLng(nextLng);
        setAddress(nextAddress);
      }}
      onPickCityCenter={onPickCityCenter}
      onViewportBoundsCommit={(b) => setBounds(b)}
      exploreTitle={`На карте: ${exploreListingsDisplay.length}`}
      exploreOpenPillLabel={`Объявления · ${exploreListingsDisplay.length}`}
      nearestLimit={3}
      nearestOptions={[3, 5, 7, 8]}
      onChangeNearestLimit={() => undefined}
      exploreListings={exploreListingsDisplay}
      exploreSearchQuery={query}
      onChangeExploreSearchQuery={setQuery}
      focusedListingPinId={null}
      onFocusNextPin={() => undefined}
      onFocusPrevPin={() => undefined}
      onSelectListingPin={() => undefined}
      listingPins={listingPins}
      markerCardStack={markerCardStack}
      onMarkerCardIndexChange={() => undefined}
      onSave={() => undefined}
      onCancel={() => undefined}
    />
  );
}

export default {
  Yandex: () => (
    <WithProviders>
      <Scenario useYandexMap />
    </WithProviders>
  ),
  WebView: () => (
    <WithProviders>
      <Scenario useYandexMap={false} />
    </WithProviders>
  ),
  GoogleFallback: () => (
    <WithProviders>
      <Scenario useYandexMap={false} />
    </WithProviders>
  ),
  PresetFromFarPoint: () => (
    <WithProviders>
      <Scenario useYandexMap={false} initialLat='1' initialLng='1' />
    </WithProviders>
  ),
  WithCoordinateForm: () => (
    <WithProviders>
      <Scenario useYandexMap={false} hideCoordinateFields={false} />
    </WithProviders>
  ),
  MarkerCardOpen: () => (
    <WithProviders>
      <Scenario
        useYandexMap={false}
        markerCardStack={{
          markerId: 'listing-1',
          isVisible: true,
          activeIndex: 0,
          items: [
            {
              id: 'listing-1',
              mediaUrls: [],
              priceLabel: '2 583 460 UZS',
              title: 'Сдаётся в аренду новая квартира',
              metaLine: '3-комн.кв · 55 м² · 3/8 этаж',
              locationLine: 'ул. Афросиаб, г. Ташкент',
              isFavorite: false,
            },
            {
              id: 'listing-2',
              mediaUrls: [],
              priceLabel: '2 900 000 UZS',
              title: 'Второй объект в маркере',
              metaLine: '2-комн.кв · 45 м² · 4/9 этаж',
              locationLine: 'Яшнабад, Ташкент',
              isFavorite: false,
            },
          ],
        }}
      />
    </WithProviders>
  ),
  MarkerCardOpenEightItems: () => (
    <WithProviders>
      <Scenario
        useYandexMap={false}
        markerCardStack={{
          markerId: 'pin:41.311100:69.279700',
          isVisible: true,
          activeIndex: 0,
          items: Array.from({ length: 8 }).map((_, index) => ({
            id: `listing-${index + 1}`,
            mediaUrls: [],
            priceLabel: `${index + 1} 000 000 UZS`,
            title: `Объявление #${index + 1}`,
            metaLine: `${index + 1}-комн.кв · 50 м²`,
            locationLine: 'Ташкент',
            isFavorite: false,
          })),
        }}
      />
    </WithProviders>
  ),
  TopBarSearchStageCityResolved: () => (
    <WithProviders>
      <Scenario
        useYandexMap={false}
        topBarActiveMode='search-by-address'
        topBarSearchStage='city-resolved'
        initialAddress='Уфа'
      />
    </WithProviders>
  ),
  TopBarSearchStageAddressResolved: () => (
    <WithProviders>
      <Scenario
        useYandexMap={false}
        topBarActiveMode='search-by-address'
        topBarSearchStage='address-resolved'
        initialAddress='Уфа, проспект Октября 92'
      />
    </WithProviders>
  ),
  TopBarPickByPinReadonly: () => (
    <WithProviders>
      <Scenario
        useYandexMap={false}
        topBarActiveMode='pick-by-pin'
        topBarSearchStage='address-resolved'
        topBarInputEditable={false}
        initialAddress='Точка: 54.735152, 55.958736'
      />
    </WithProviders>
  ),
  TopBarMyLocationReadonly: () => (
    <WithProviders>
      <Scenario
        useYandexMap={false}
        topBarActiveMode='my-location'
        topBarSearchStage='address-resolved'
        topBarInputEditable={false}
        initialAddress='Уфа, Центр'
      />
    </WithProviders>
  ),
  MapModeModalVisible: () => (
    <WithProviders>
      <Scenario useYandexMap={false} mapModeModalVisible />
    </WithProviders>
  ),
  MarkerCardHidden: () => (
    <WithProviders>
      <Scenario
        useYandexMap={false}
        markerCardStack={{
          markerId: 'listing-hidden',
          isVisible: false,
          activeIndex: 0,
          items: [
            {
              id: 'listing-hidden',
              mediaUrls: [],
              priceLabel: '1 000 000 UZS',
              title: 'Скрытая карточка',
              metaLine: '2-комн.кв · 40 м²',
              locationLine: 'Ташкент',
              isFavorite: false,
            },
          ],
        }}
      />
    </WithProviders>
  ),
};
