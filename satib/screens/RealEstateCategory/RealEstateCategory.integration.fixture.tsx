/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Alert } from 'react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';

import type { SortSelectOption } from '@/components/Molecules/SortSelectWithSearch';
import type { AppHeaderAction } from '@/wrapper/AppHeader/AppHeader.types';

import { RealEstateCategoryView } from './RealEstateCategory.screen';
import type { RealEstateCategoryViewModel } from './RealEstateCategory.types';

function WithProviders({ children }: React.PropsWithChildren) {
  return (
    <SafeAreaProvider>
      <LinguiProvider>{children}</LinguiProvider>
    </SafeAreaProvider>
  );
}

const sortOptions: SortSelectOption[] = [
  { id: 'new', label: 'Новые' },
  { id: 'old', label: 'Старые' },
  { id: 'with-photo', label: 'С фото' },
] as any;

const rightActions: AppHeaderAction[] = [
  {
    key: 'notifications',
    testID: 'real-estate-category-notifications',
    accessibilityLabel: 'Уведомления',
    icon: { ios: 'bell', android: 'notifications', web: 'notifications' } as const,
    onPress: () => Alert.alert('RealEstate fixture', 'Notifications'),
    badge: 'dot',
  },
];

const img = require('@/assets/images/values/image.png');

const baseVm: RealEstateCategoryViewModel = {
  categoryHeading: 'Недвижимость',
  subcategories: [
    { id: 're-sub-1', label: 'Квартиры', image: img, offer: { id: 'o1', title: 'Квартиры', subtitle: '', priceText: '' } },
    { id: 're-sub-2', label: 'Дома', image: img, offer: { id: 'o2', title: 'Дома', subtitle: '', priceText: '' } },
  ],
  accordionTitle: 'Популярные предложения',
  accordionItems: [
    { id: 'acc-1', title: 'Квартира в новостройке', subtitle: '92 м² • 5 этаж', priceText: '' },
    { id: 'acc-2', title: 'Дом с участком', subtitle: '6 соток • Чирчик', priceText: '' },
  ],
  recommendationsTitle: 'Рекомендации для вас',
  recommendationsItems: [
    { id: 'rec-1', title: '3-комнатная квартира', subtitle: 'Ташкент', priceText: '278 878', image: img },
    { id: 'rec-2', title: 'Дом 120 м²', subtitle: 'Чирчик', priceText: '1 250 000', image: img },
  ],
  sortLabel: 'Сортировать',
  filtersLabel: 'Фильтры',
  activeFiltersCount: 0,
  sortModalTitle: 'Сортировка',
  closeModalLabel: 'Закрыть',
};

export default {
  Default: () => (
    <WithProviders>
      <RealEstateCategoryView
        vm={baseVm}
        searchQuery=""
        onChangeSearchQuery={() => undefined}
        canGoBack
        onPressBack={() => Alert.alert('RealEstate fixture', 'Back')}
        rightActions={rightActions}
        onPressSearchMenu={() => Alert.alert('RealEstate fixture', 'Search menu')}
        onPressFilters={() => Alert.alert('RealEstate fixture', 'Filters')}
        onPressSubcategory={(c) => Alert.alert('RealEstate fixture', `Subcategory: ${c.id}`)}
        onPressItem={(item) => Alert.alert('RealEstate fixture', `Item: ${item.id}`)}
        selectedSortId="new"
        sortDescription="Новые"
        sortOptions={sortOptions}
        onSelectSort={() => undefined}
        status={{
          subcategories: { isLoading: false, isError: false, isEmpty: baseVm.subcategories.length === 0 },
          sortFilter: { isLoading: false, isError: false, isEmpty: false },
          accordion: { isLoading: false, isError: false, isEmpty: baseVm.accordionItems.length === 0 },
          recommendations: { isLoading: false, isError: false, isEmpty: baseVm.recommendationsItems.length === 0 },
        }}
      />
    </WithProviders>
  ),
  ActiveFilters: () => (
    <WithProviders>
      <RealEstateCategoryView
        vm={{ ...baseVm, activeFiltersCount: 3 }}
        searchQuery=""
        onChangeSearchQuery={() => undefined}
        canGoBack
        onPressBack={() => Alert.alert('RealEstate fixture', 'Back')}
        rightActions={rightActions}
        onPressSearchMenu={() => Alert.alert('RealEstate fixture', 'Search menu')}
        onPressFilters={() => Alert.alert('RealEstate fixture', 'Filters')}
        onPressSubcategory={(c) => Alert.alert('RealEstate fixture', `Subcategory: ${c.id}`)}
        onPressItem={(item) => Alert.alert('RealEstate fixture', `Item: ${item.id}`)}
        selectedSortId="new"
        sortDescription="Новые"
        sortOptions={sortOptions}
        onSelectSort={() => undefined}
        status={{
          subcategories: { isLoading: false, isError: false, isEmpty: baseVm.subcategories.length === 0 },
          sortFilter: { isLoading: false, isError: false, isEmpty: false },
          accordion: { isLoading: false, isError: false, isEmpty: baseVm.accordionItems.length === 0 },
          recommendations: { isLoading: false, isError: false, isEmpty: baseVm.recommendationsItems.length === 0 },
        }}
      />
    </WithProviders>
  ),
  EmptyAccordion: () => (
    <WithProviders>
      <RealEstateCategoryView
        vm={{ ...baseVm, accordionItems: [] }}
        searchQuery=""
        onChangeSearchQuery={() => undefined}
        canGoBack
        onPressBack={() => Alert.alert('RealEstate fixture', 'Back')}
        rightActions={rightActions}
        onPressSearchMenu={() => Alert.alert('RealEstate fixture', 'Search menu')}
        onPressFilters={() => Alert.alert('RealEstate fixture', 'Filters')}
        onPressSubcategory={(c) => Alert.alert('RealEstate fixture', `Subcategory: ${c.id}`)}
        onPressItem={(item) => Alert.alert('RealEstate fixture', `Item: ${item.id}`)}
        selectedSortId="new"
        sortDescription="Новые"
        sortOptions={sortOptions}
        onSelectSort={() => undefined}
        status={{
          subcategories: { isLoading: false, isError: false, isEmpty: baseVm.subcategories.length === 0 },
          sortFilter: { isLoading: false, isError: false, isEmpty: false },
          accordion: { isLoading: false, isError: false, isEmpty: true },
          recommendations: { isLoading: false, isError: false, isEmpty: baseVm.recommendationsItems.length === 0 },
        }}
      />
    </WithProviders>
  ),
  EmptyRecommendations: () => (
    <WithProviders>
      <RealEstateCategoryView
        vm={{ ...baseVm, recommendationsItems: [] }}
        searchQuery=""
        onChangeSearchQuery={() => undefined}
        canGoBack
        onPressBack={() => Alert.alert('RealEstate fixture', 'Back')}
        rightActions={rightActions}
        onPressSearchMenu={() => Alert.alert('RealEstate fixture', 'Search menu')}
        onPressFilters={() => Alert.alert('RealEstate fixture', 'Filters')}
        onPressSubcategory={(c) => Alert.alert('RealEstate fixture', `Subcategory: ${c.id}`)}
        onPressItem={(item) => Alert.alert('RealEstate fixture', `Item: ${item.id}`)}
        selectedSortId="new"
        sortDescription="Новые"
        sortOptions={sortOptions}
        onSelectSort={() => undefined}
        status={{
          subcategories: { isLoading: false, isError: false, isEmpty: baseVm.subcategories.length === 0 },
          sortFilter: { isLoading: false, isError: false, isEmpty: false },
          accordion: { isLoading: false, isError: false, isEmpty: baseVm.accordionItems.length === 0 },
          recommendations: { isLoading: false, isError: false, isEmpty: true },
        }}
      />
    </WithProviders>
  ),
  LoadingAccordion: () => (
    <WithProviders>
      <RealEstateCategoryView
        vm={{ ...baseVm, accordionItems: [] }}
        searchQuery=""
        onChangeSearchQuery={() => undefined}
        canGoBack
        onPressBack={() => Alert.alert('RealEstate fixture', 'Back')}
        rightActions={rightActions}
        onPressSearchMenu={() => Alert.alert('RealEstate fixture', 'Search menu')}
        onPressFilters={() => Alert.alert('RealEstate fixture', 'Filters')}
        onPressSubcategory={(c) => Alert.alert('RealEstate fixture', `Subcategory: ${c.id}`)}
        onPressItem={(item) => Alert.alert('RealEstate fixture', `Item: ${item.id}`)}
        selectedSortId="new"
        sortDescription="Новые"
        sortOptions={sortOptions}
        onSelectSort={() => undefined}
        status={{
          subcategories: { isLoading: false, isError: false, isEmpty: baseVm.subcategories.length === 0 },
          sortFilter: { isLoading: false, isError: false, isEmpty: false },
          accordion: { isLoading: true, isError: false, isEmpty: false },
          recommendations: { isLoading: false, isError: false, isEmpty: baseVm.recommendationsItems.length === 0 },
        }}
      />
    </WithProviders>
  ),
  LoadingRecommendations: () => (
    <WithProviders>
      <RealEstateCategoryView
        vm={{ ...baseVm, recommendationsItems: [] }}
        searchQuery=""
        onChangeSearchQuery={() => undefined}
        canGoBack
        onPressBack={() => Alert.alert('RealEstate fixture', 'Back')}
        rightActions={rightActions}
        onPressSearchMenu={() => Alert.alert('RealEstate fixture', 'Search menu')}
        onPressFilters={() => Alert.alert('RealEstate fixture', 'Filters')}
        onPressSubcategory={(c) => Alert.alert('RealEstate fixture', `Subcategory: ${c.id}`)}
        onPressItem={(item) => Alert.alert('RealEstate fixture', `Item: ${item.id}`)}
        selectedSortId="new"
        sortDescription="Новые"
        sortOptions={sortOptions}
        onSelectSort={() => undefined}
        status={{
          subcategories: { isLoading: false, isError: false, isEmpty: baseVm.subcategories.length === 0 },
          sortFilter: { isLoading: false, isError: false, isEmpty: false },
          accordion: { isLoading: false, isError: false, isEmpty: baseVm.accordionItems.length === 0 },
          recommendations: { isLoading: true, isError: false, isEmpty: false },
        }}
      />
    </WithProviders>
  ),
  LoadingAll: () => (
    <WithProviders>
      <RealEstateCategoryView
        vm={{ ...baseVm, subcategories: [], accordionItems: [], recommendationsItems: [] }}
        searchQuery=""
        onChangeSearchQuery={() => undefined}
        canGoBack
        onPressBack={() => Alert.alert('RealEstate fixture', 'Back')}
        rightActions={rightActions}
        onPressSearchMenu={() => Alert.alert('RealEstate fixture', 'Search menu')}
        onPressFilters={() => Alert.alert('RealEstate fixture', 'Filters')}
        onPressSubcategory={(c) => Alert.alert('RealEstate fixture', `Subcategory: ${c.id}`)}
        onPressItem={(item) => Alert.alert('RealEstate fixture', `Item: ${item.id}`)}
        selectedSortId="new"
        sortDescription="Новые"
        sortOptions={sortOptions}
        onSelectSort={() => undefined}
        status={{
          subcategories: { isLoading: true, isError: false, isEmpty: false },
          sortFilter: { isLoading: false, isError: false, isEmpty: false },
          accordion: { isLoading: true, isError: false, isEmpty: false },
          recommendations: { isLoading: true, isError: false, isEmpty: false },
        }}
      />
    </WithProviders>
  ),
  ErrorRecommendations: () => (
    <WithProviders>
      <RealEstateCategoryView
        vm={{ ...baseVm, recommendationsItems: [] }}
        searchQuery=""
        onChangeSearchQuery={() => undefined}
        canGoBack
        onPressBack={() => Alert.alert('RealEstate fixture', 'Back')}
        rightActions={rightActions}
        onPressSearchMenu={() => Alert.alert('RealEstate fixture', 'Search menu')}
        onPressFilters={() => Alert.alert('RealEstate fixture', 'Filters')}
        onPressSubcategory={(c) => Alert.alert('RealEstate fixture', `Subcategory: ${c.id}`)}
        onPressItem={(item) => Alert.alert('RealEstate fixture', `Item: ${item.id}`)}
        selectedSortId="new"
        sortDescription="Новые"
        sortOptions={sortOptions}
        onSelectSort={() => undefined}
        status={{
          subcategories: { isLoading: false, isError: false, isEmpty: baseVm.subcategories.length === 0 },
          sortFilter: { isLoading: false, isError: false, isEmpty: false },
          accordion: { isLoading: false, isError: false, isEmpty: baseVm.accordionItems.length === 0 },
          recommendations: { isLoading: false, isError: true, isEmpty: false },
        }}
      />
    </WithProviders>
  ),
};

