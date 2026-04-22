/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { LinguiProvider } from '@/i18n/LinguiProvider';
import type { ListingWizardCategoryNode } from '@/features/listing-wizard';
import type { CategoryFiltersViewModel } from './CategoryFilters.types';
import { CategoryFiltersWrapper } from './CategoryFilters.wrapper';
import { DIAGONAL_OPTIONS } from './CategoryFilters.constants';

const MOCK_CATEGORY_TREE: ListingWizardCategoryNode = {
  id: 'root',
  title: 'Root',
  children: [
    { id: 'monoblocks', title: 'Моноблоки', children: [] },
    { id: 'laptops', title: 'Ноутбуки', children: [] },
  ],
};

const vm: CategoryFiltersViewModel = {
  title: 'Фильтры',
  clearLabel: 'Очистить',
  categorySelectionClearLabel: 'Снять выбор',
  applyLabel: 'Начать поиск',
  categoryLabel: 'Категория',
  locationLabel: 'Местоположение',
  locationCountryRowLabel: 'Страна',
  locationDistrictRowLabel: 'Район',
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
  chooseOnYandexMapLabel: 'Выбрать точку на карте',
  chooseInWebViewMapLabel: 'Открыть карту в WebView',
  byGeolocationLabel: 'Определить по геолокации',
  selectedCategory: 'Моноблоки',
  selectedLocation: 'Ташкент, Мирабадский р-н',
  subcategoryRowLabel: 'Подкатегория',
  refineCategoryRowLabel: 'Уточнение',
  categorySelectPlaceholder: 'Выберите',
  categoryModalSlot0Title: 'Выбор категории',
  categoryModalSlot1Title: 'Выбор подкатегории',
  categoryModalSlot2Title: 'Уточнение категории',
  categorySearchPlaceholder: 'Поиск по категориям…',
  categoryTreeErrorTitle: 'Не удалось загрузить категории',
  modalCloseLabel: 'Закрыть',
  locationCountryClearA11y: 'Сбросить страну',
  locationDistrictClearA11y: 'Сбросить регион',
  vehiclePickSearchPlaceholder: 'Поиск...',
  vehicleApplyLabel: 'Применить',
  vehicleCascade: {
    kindLabel: 'Вид транспорта',
    yearLabel: 'Год',
    makeLabel: 'Марка',
    modelLabel: 'Модель',
    emptyList: 'Ошибка загрузки',
    retryLabel: 'Повторить',
    kindAuto: 'Легковой',
    kindTruck: 'Грузовой',
    kindMoto: 'Мото',
    kindBoat: 'Водный',
    modalKindTitle: 'Вид транспорта',
    modalYearTitle: 'Год',
    modalMakeTitle: 'Марка',
    modalModelTitle: 'Модель',
  },
};

const initialValues = {
  category: 'Моноблоки',
  location: 'Ташкент, Мирабадский р-н',
  locationSearchRegionSlug: '',
  locationCountryId: '',
  locationDistrictId: '',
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
  const queryClient = new QueryClient();
  return (
    <SafeAreaProvider>
      <LinguiProvider>
        <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
      </LinguiProvider>
    </SafeAreaProvider>
  );
}

export default {
  Default: () => (
    <WithProviders>
      <CategoryFiltersWrapper
        vm={vm}
        locale='ru'
        categoryTreeRoot={MOCK_CATEGORY_TREE}
        categoryTreeLoading={false}
        categoryTreeError={false}
        onCategoryTreeRetry={() => undefined}
        adsRegionsTree={undefined}
        adsRegionsTreeLoading={false}
        adsRegionsTreeError={false}
        onAdsRegionsTreeRetry={() => undefined}
        diagonalOptions={DIAGONAL_OPTIONS}
        initialValues={initialValues}
        pickedMap={undefined}
        onOpenMapPicker={() => undefined}
        onMapSourceSelected={() => undefined}
        onClose={() => undefined}
        onApplyDraft={() => undefined}
        onClear={() => undefined}
        onCategorySlotBlocked={() => undefined}
      />
    </WithProviders>
  ),
  WithPickedMap: () => (
    <WithProviders>
      <CategoryFiltersWrapper
        vm={vm}
        locale='ru'
        categoryTreeRoot={MOCK_CATEGORY_TREE}
        categoryTreeLoading={false}
        categoryTreeError={false}
        onCategoryTreeRetry={() => undefined}
        adsRegionsTree={undefined}
        adsRegionsTreeLoading={false}
        adsRegionsTreeError={false}
        onAdsRegionsTreeRetry={() => undefined}
        diagonalOptions={DIAGONAL_OPTIONS}
        initialValues={initialValues}
        pickedMap={{ lat: 55.7558, lng: 37.6173, address: 'Москва, центр', source: 'webview' }}
        onOpenMapPicker={() => undefined}
        onMapSourceSelected={() => undefined}
        onClose={() => undefined}
        onApplyDraft={() => undefined}
        onClear={() => undefined}
        onCategorySlotBlocked={() => undefined}
      />
    </WithProviders>
  ),
};
