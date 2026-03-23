/* eslint-disable lingui/no-unlocalized-strings */
import React, { useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { LinguiProvider } from '@/i18n/LinguiProvider';
import { CategoryFiltersMapPickerView } from './CategoryFiltersMapPicker.screen';

const vm = {
  titleYandex: 'Выбор точки: Яндекс.Карты',
  titleWebView: 'Выбор точки: WebView карта',
  subtitle: 'Укажите координаты и адрес точки для фильтрации',
  latitudeLabel: 'Широта',
  longitudeLabel: 'Долгота',
  addressLabel: 'Адрес',
  pickPointLabel: 'Нажмите для выбора точки по умолчанию',
  saveLabel: 'Сохранить точку',
  cancelLabel: 'Отмена',
};

function WithProviders({ children }: React.PropsWithChildren) {
  return (
    <SafeAreaProvider>
      <LinguiProvider>{children}</LinguiProvider>
    </SafeAreaProvider>
  );
}

function Scenario({ source }: { source: 'yandex' | 'webview' }) {
  const [lat, setLat] = useState('');
  const [lng, setLng] = useState('');
  const [address, setAddress] = useState('');
  return (
    <CategoryFiltersMapPickerView
      vm={vm}
      source={source}
      lat={lat}
      lng={lng}
      address={address}
      onChangeLat={setLat}
      onChangeLng={setLng}
      onChangeAddress={setAddress}
      onPickPreset={(nextLat, nextLng, nextAddress) => {
        setLat(nextLat);
        setLng(nextLng);
        setAddress(nextAddress);
      }}
      onSave={() => undefined}
      onCancel={() => undefined}
    />
  );
}

export default {
  Yandex: () => (
    <WithProviders>
      <Scenario source='yandex' />
    </WithProviders>
  ),
  WebView: () => (
    <WithProviders>
      <Scenario source='webview' />
    </WithProviders>
  ),
};
