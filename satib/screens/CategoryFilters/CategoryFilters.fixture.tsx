/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { LinguiProvider } from '@/i18n/LinguiProvider';
import type { CategoryFiltersViewModel } from './CategoryFilters.types';
import { CategoryFiltersWrapper } from './CategoryFilters.wrapper';
import { DIAGONAL_OPTIONS } from './CategoryFilters.constants';

const vm: CategoryFiltersViewModel = {
  title: 'Фильтры',
  clearLabel: 'Очистить',
  applyLabel: 'Показать 2 объявления',
  categoryLabel: 'Категория',
  locationLabel: 'Местоположение',
  priceLabel: 'Цена, сум',
  conditionLabel: 'Состояние',
  anyConditionLabel: 'Любое',
  newConditionLabel: 'Новое',
  usedConditionLabel: 'Б/у',
  diagonalLabel: 'Диагональ экрана',
  processorManufacturerLabel: 'Производитель процессора',
  processorManufacturerPlaceholder: 'Введите название...',
  processorModelLabel: 'Модель процессора',
  processorModelPlaceholder: 'Выберите модели...',
  ratingLabel: 'Рейтинг продавца',
  ratingFromLabel: 'От',
  ratingToLabel: 'До',
  exchangeLabel: 'Товары на обмен',
  chooseOnYandexMapLabel: 'Выбрать точку в Яндекс.Картах',
  chooseInWebViewMapLabel: 'Открыть карту в WebView',
  byGeolocationLabel: 'Определить по геолокации',
  selectedCategory: 'Моноблоки',
  selectedLocation: 'Ташкент, Мирабадский р-н',
};

const initialValues = {
  category: 'Моноблоки',
  location: 'Ташкент, Мирабадский р-н',
  minPrice: '',
  maxPrice: '',
  condition: 'any' as const,
  diagonal: ['21.5"'],
  processorManufacturers: ['cyrix'],
  processorModels: [],
  ratingFrom: '0',
  ratingTo: '10',
  exchangeEnabled: false,
  mapSource: 'list' as const,
  mapLat: '',
  mapLng: '',
  mapAddress: '',
};

function WithProviders({ children }: React.PropsWithChildren) {
  return (
    <SafeAreaProvider>
      <LinguiProvider>{children}</LinguiProvider>
    </SafeAreaProvider>
  );
}

export default {
  Default: () => (
    <WithProviders>
      <CategoryFiltersWrapper
        vm={vm}
        diagonalOptions={DIAGONAL_OPTIONS}
        initialValues={initialValues}
        pickedMap={undefined}
        onOpenMapPicker={() => undefined}
        onMapSourceSelected={() => undefined}
        onClose={() => undefined}
        onApplyDraft={() => undefined}
        onClear={() => undefined}
      />
    </WithProviders>
  ),
  WithPickedMap: () => (
    <WithProviders>
      <CategoryFiltersWrapper
        vm={vm}
        diagonalOptions={DIAGONAL_OPTIONS}
        initialValues={initialValues}
        pickedMap={{ lat: 41.311081, lng: 69.240562, address: 'Ташкент, центр', source: 'yandex' }}
        onOpenMapPicker={() => undefined}
        onMapSourceSelected={() => undefined}
        onClose={() => undefined}
        onApplyDraft={() => undefined}
        onClear={() => undefined}
      />
    </WithProviders>
  ),
};
