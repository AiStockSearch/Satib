import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import React, { useMemo, useState } from 'react';
import type { AppStackParamList } from '@/navigation/types';
import { APP_ROUTER } from '@/constants/ROUTER';
import { CategoryFiltersMapPickerView } from './CategoryFiltersMapPicker.screen';

type Props = NativeStackScreenProps<AppStackParamList, 'CategoryFiltersMapPicker'>;

export function CategoryFiltersMapPickerScreen({ navigation, route }: Props) {
  const { i18n } = useLingui();
  const [lat, setLat] = useState(route.params.initialLat == null ? '' : String(route.params.initialLat));
  const [lng, setLng] = useState(route.params.initialLng == null ? '' : String(route.params.initialLng));
  const [address, setAddress] = useState(route.params.initialAddress ?? '');

  const vm = useMemo(
    () => ({
      titleYandex: i18n._(t`Выбор точки: Яндекс.Карты`),
      titleWebView: i18n._(t`Выбор точки: WebView карта`),
      subtitle: i18n._(t`Укажите координаты и адрес точки для фильтрации`),
      latitudeLabel: i18n._(t`Широта`),
      longitudeLabel: i18n._(t`Долгота`),
      addressLabel: i18n._(t`Адрес`),
      pickPointLabel: i18n._(t`Нажмите для выбора точки по умолчанию`),
      saveLabel: i18n._(t`Сохранить точку`),
      cancelLabel: i18n._(t`Отмена`),
    }),
    [i18n]
  );

  return (
    <CategoryFiltersMapPickerView
      vm={vm}
      source={route.params.source}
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
      onSave={() => {
        const parsedLat = Number(lat);
        const parsedLng = Number(lng);
        navigation.navigate(APP_ROUTER.CategoryFilters, {
          pickedMap: {
            lat: Number.isFinite(parsedLat) ? parsedLat : 0,
            lng: Number.isFinite(parsedLng) ? parsedLng : 0,
            address,
            source: route.params.source,
          },
        });
      }}
      onCancel={() => navigation.goBack()}
    />
  );
}
