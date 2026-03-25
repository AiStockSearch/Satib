/* eslint-disable lingui/no-unlocalized-strings */
import React, { useMemo, useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { LinguiProvider } from '@/i18n/LinguiProvider';
import { AppRestyleProvider } from '@/theme';
import {
  MAP_PICKER_CITY_VIEW_BOUNDS,
  MAP_PICKER_MOCK_CITIES,
  MAP_PICKER_MOCK_DISTRICTS,
  MAP_PICKER_MOCK_LISTINGS,
  filterMockListingsByBounds,
  filterMockListingsByLocation,
} from './data/mapPickerMockListings';
import type { MapLatLngBounds } from './utils/mapBoundsUtils';
import { centerOfLatLngBounds } from './utils/mapBoundsUtils';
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
  exploreExpandHint: 'Развернуть',
  districtPlaceholder: 'Район',
  cityModalTitle: 'Населённый пункт',
  districtModalTitle: 'Район',
  locationModalCloseLabel: 'Закрыть',
  selectedPointAccessibilityFallback: 'Выбранная точка',
  coordinateLatLabel: 'Широта',
  coordinateLngLabel: 'Долгота',
  coordinateAddressLabel: 'Адрес',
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
}: {
  useYandexMap: boolean;
  hideCoordinateFields?: boolean;
  initialLat?: string;
  initialLng?: string;
  initialAddress?: string;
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
  const [bounds, setBounds] = useState<MapLatLngBounds | null>(defaultBounds);
  const [selectedCity, setSelectedCity] = useState<string>(MAP_PICKER_MOCK_CITIES[0]);
  const [selectedDistrict, setSelectedDistrict] = useState('');

  const mapFallbackCenter = useMemo(() => {
    const b = MAP_PICKER_CITY_VIEW_BOUNDS[selectedCity];
    if (!b) return { latitude: 41.3, longitude: 69.28 };
    return centerOfLatLngBounds(b);
  }, [selectedCity]);

  const onPickCityCenter = () => {
    const b = MAP_PICKER_CITY_VIEW_BOUNDS[selectedCity];
    if (!b) return;
    const c = centerOfLatLngBounds(b);
    setLat(c.latitude.toFixed(6));
    setLng(c.longitude.toFixed(6));
    setAddress(selectedCity);
  };

  const listingsAfterLocation = useMemo(
    () => filterMockListingsByLocation(selectedCity, selectedDistrict, MAP_PICKER_MOCK_LISTINGS),
    [selectedCity, selectedDistrict]
  );

  const inBounds = useMemo(
    () => filterMockListingsByBounds(bounds, listingsAfterLocation),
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

  const districtOptions = MAP_PICKER_MOCK_DISTRICTS[selectedCity]
    ? [...MAP_PICKER_MOCK_DISTRICTS[selectedCity]]
    : ['Все районы'];

  return (
    <CategoryFiltersMapPickerView
      vm={vm}
      topBarCityLabel={selectedCity}
      topBarDistrictLabel={selectedDistrict}
      topBarActiveFiltersCount={3}
      topBarBackAccessibilityLabel='Назад'
      onTopBarPressFilters={() => undefined}
      cityOptions={[...MAP_PICKER_MOCK_CITIES]}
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
      exploreListings={exploreListingsDisplay}
      exploreSearchQuery={query}
      onChangeExploreSearchQuery={setQuery}
      listingPins={listingPins}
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
};
