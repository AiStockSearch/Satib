/* eslint-disable lingui/no-unlocalized-strings */
import React, { useState } from 'react';
import { View } from 'react-native';

import { composeListingAddressLabel, type AddressSearchSuggestion } from '@/features/listing-wizard';

import { MapsSelectWizard } from '../components/MapsSelectWizard';
import type { MapsSelectWizardCopy } from '../components/MapsSelectWizard';

const MOCK_COPY: MapsSelectWizardCopy = {
  searchPlaceholder: 'Улица, район, город…',
  searchAccessibilityLabel: 'Поиск адреса',
  addressModalTitle: 'Адрес объявления',
  addressModalSubtitle: 'Точка на карте не меняется, пока вы сами не выберете другое место.',
  addressFieldPostal: 'Индекс',
  addressFieldRegion: 'Регион / субъект',
  addressFieldCity: 'Город',
  addressFieldDistrict: 'Район',
  addressFieldStreet: 'Улица',
  addressFieldHouse: 'Дом, корпус',
  addressFieldHouseRequired: 'Укажите номер дома',
  addressModalSubmitLabel: 'Сохранить адрес',
  addressModalCancelLabel: 'Отмена',
  addressModalCloseLabel: 'Закрыть',
  addressModalGeocodeNotFound: 'Точку не нашли',
  addressModalGeocodeEmpty: 'Введите адрес',
  openAddressEditorAccessibilityLabel: 'Открыть полный адрес',
};

const SUG_TASHKENT: AddressSearchSuggestion = {
  id: 's-tashkent-navoi',
  primaryText: 'Ташкент, ул. Навои',
  secondaryText: 'Узбекистан',
  kind: 'street',
  sortRank: 1,
  position: { latitude: 41.311151, longitude: 69.279737 },
  formattedLabel: 'Ташкент, ул. Навои, 1',
};

const SUG_SAMARKAND: AddressSearchSuggestion = {
  id: 's-samarkand',
  primaryText: 'Самарканд, Регистан',
  secondaryText: 'Узбекистан',
  kind: 'locality',
  sortRank: 2,
  position: { latitude: 39.6542, longitude: 66.9597 },
  formattedLabel: 'Самарканд, площадь Регистан',
};

type ShellProps = {
  initialQuery?: string;
  initialSuggestions?: AddressSearchSuggestion[];
  searchLoading?: boolean;
  markerLatitude?: number | null;
  markerLongitude?: number | null;
};

function Step1FixtureShell({
  initialQuery = '',
  initialSuggestions = [],
  searchLoading = false,
  markerLatitude = null,
  markerLongitude = null,
}: ShellProps) {
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [suggestions, setSuggestions] = useState<AddressSearchSuggestion[]>(initialSuggestions);
  const [lat, setLat] = useState<number | null>(markerLatitude);
  const [lon, setLon] = useState<number | null>(markerLongitude);
  const [addressForm, setAddressForm] = useState({
    regionName: '',
    cityName: '',
    districtName: '',
    postalCode: '',
    street: '',
    houseNumber: '',
    apartment: '',
  });
  const [manualSubmitLoading, setManualSubmitLoading] = useState(false);

  return (
    <View style={{ flex: 1 }}>
      <MapsSelectWizard
        searchQuery={searchQuery}
        onSearchQueryChange={setSearchQuery}
        suggestions={suggestions}
        searchLoading={searchLoading}
        onSelectSuggestion={(item) => {
          setSearchQuery(item.formattedLabel);
          setSuggestions([]);
          setLat(item.position.latitude);
          setLon(item.position.longitude);
        }}
        markerLatitude={lat}
        markerLongitude={lon}
        onMapPickCoordinate={(latitude, longitude) => {
          setLat(latitude);
          setLon(longitude);
        }}
        onMyLocationPress={() => undefined}
        addressForm={addressForm}
        onApplyManualAddress={(form) => {
          setAddressForm(form);
          setSearchQuery(composeListingAddressLabel(form));
        }}
        onSubmitManualAddressToMap={async (form) => {
          setManualSubmitLoading(true);
          setAddressForm(form);
          setLat(41.311151);
          setLon(69.279737);
          setSearchQuery(composeListingAddressLabel(form));
          setManualSubmitLoading(false);
          return true;
        }}
        manualAddressSubmitLoading={manualSubmitLoading}
        manualAddressSubmitError={null}
        onClearManualAddressMapSubmitError={() => undefined}
        copy={MOCK_COPY}
        markerAccessibilityHint='Выбранная точка на карте'
        myLocationAccessibilityLabel='Моё местоположение'
      />
    </View>
  );
}

export default {
  /** Пустой запрос, без подсказок и маркера. */
  EmptyDraft: () => <Step1FixtureShell />,
  /** Индикатор загрузки подсказок. */
  SearchLoading: () => <Step1FixtureShell initialQuery='Таш' searchLoading />,
  /** Список подсказок (тап по строке переносит маркер и очищает список). */
  WithSuggestions: () => <Step1FixtureShell initialQuery='Таш' initialSuggestions={[SUG_TASHKENT, SUG_SAMARKAND]} />,
  /** Запрос без выдачи (прокси «ничего не найдено» / после ошибки поиска). */
  QueryNoResults: () => <Step1FixtureShell initialQuery='zzz-no-match' />,
  /** Адрес и координаты уже выбраны (карта с маркером). */
  SelectedAddress: () => (
    <Step1FixtureShell
      initialQuery={SUG_TASHKENT.formattedLabel}
      markerLatitude={SUG_TASHKENT.position.latitude}
      markerLongitude={SUG_TASHKENT.position.longitude}
    />
  ),
};

