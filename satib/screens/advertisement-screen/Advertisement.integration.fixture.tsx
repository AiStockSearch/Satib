import React from 'react';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { appRestyleThemeLight } from '@/theme/restyleTheme';
import type { AdvertisementItemModel, AdvertisementViewProps } from '@/types/advertisementScreen.types';

import { AdvertisementScreenView } from './Advertisement.screen';

const noop = () => undefined;
const noopId = (_id: string) => undefined;

const sampleItems: AdvertisementItemModel[] = [
  {
    id: 'ad-1',
    title: 'HP Pavilion 15, 2021 года выпуска...',
    priceText: '278 878 сум',
    locationText: 'Ташкент, Алмазарский р-н',
    status: 'active',
    statusText: 'Активно еще 13 дней',
    counts: { views: 15, likes: 15, calls: 15, messages: 15 },
  },
  {
    id: 'ad-2',
    title: 'HP Pavilion 15, 2021 года выпуска...',
    priceText: '278 878 сум',
    locationText: 'Ташкент, Алмазарский р-н',
    status: 'moderation',
    statusText: 'Проверяется модератором',
    statusHint: 'Обычно это занимает до 24 часов',
    counts: { views: 0, likes: 0, calls: 0, messages: 0 },
  },
];

function buildProps(overrides: Partial<AdvertisementViewProps> = {}): AdvertisementViewProps {
  return {
    screenBg: appRestyleThemeLight.colors.advertisementScreenCanvas,
    headerTitle: 'Мои объявления',
    cartCount: 5,
    filterLabel: 'Сортировать по',
    filterDescription: 'Новые',
    sortOptions: [
      { id: 'new', label: 'Новые' },
      { id: 'old', label: 'Старые' },
    ],
    selectedSortId: 'new',
    items: sampleItems,
    onPressBack: noop,
    onSelectSorting: noopId,
    onOpenTitleSearchModal: noop,
    onPressAdvertise: noopId,
    onPressEdit: noopId,
    onPressDelete: noopId,
    onPressMore: noopId,
    onPressHeaderStatus: noop,
    ...overrides,
  };
}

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
      <View style={{ flex: 1 }}>
        <AdvertisementScreenView {...buildProps()} />
      </View>
    </WithProviders>
  ),
  EmptyList: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <AdvertisementScreenView {...buildProps({ items: [], cartCount: 0 })} />
      </View>
    </WithProviders>
  ),
  SingleItem: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <AdvertisementScreenView {...buildProps({ items: [sampleItems[0]!] })} />
      </View>
    </WithProviders>
  ),
  SearchModalOpen: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <AdvertisementScreenView
          {...buildProps({
            searchModalVisible: true,
            searchModalItems: [
              { id: 'brand-1', label: 'Apple (iPhone)' },
              { id: 'brand-2', label: 'Samsung' },
              { id: 'brand-3', label: 'Xiaomi' },
            ],
            searchModalQuery: 'ap',
          })}
        />
      </View>
    </WithProviders>
  ),
  SearchModalLoading: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <AdvertisementScreenView
          {...buildProps({
            searchModalVisible: true,
            searchModalLoading: true,
            searchModalItems: [],
            searchModalQuery: 'sam',
          })}
        />
      </View>
    </WithProviders>
  ),
  SearchModalError: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <AdvertisementScreenView
          {...buildProps({
            searchModalVisible: true,
            searchModalErrorText: 'Не удалось загрузить бренды. Попробуйте снова.',
            searchModalItems: [],
            searchModalQuery: 'iph',
          })}
        />
      </View>
    </WithProviders>
  ),
  SearchModalEmptyResult: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <AdvertisementScreenView
          {...buildProps({
            searchModalVisible: true,
            searchModalItems: [],
            searchModalQuery: 'non-existent-brand',
          })}
        />
      </View>
    </WithProviders>
  ),
  ActivePromotionsModalOpen: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <AdvertisementScreenView
          {...buildProps({
            activePromotionsModalVisible: true,
            activePromotionsItems: [
              {
                id: 'top',
                title: 'Поднятие в топ',
                statusText: 'Осталось: 30 дней',
                iconName: 'chart.bar.fill',
                iconColor: appRestyleThemeLight.colors.promotionIconTop,
                iconBg: appRestyleThemeLight.colors.promotionWashTop,
              },
              {
                id: 'price',
                title: 'Выделение цены',
                statusText: 'Осталось: 1 день',
                statusColor: appRestyleThemeLight.colors.promotionStatusInsufficient,
                iconName: 'tag.fill',
                iconColor: appRestyleThemeLight.colors.promotionIconPrice,
                iconBg: appRestyleThemeLight.colors.promotionWashPrice,
              },
            ],
          })}
        />
      </View>
    </WithProviders>
  ),
  ListingActionsModalOpen: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <AdvertisementScreenView
          {...buildProps({
            listingActionsModalVisible: true,
            listingActionItems: [
              { id: 'edit', label: 'Редактировать', iconName: 'pencil.and.outline' },
              { id: 'autorenew', label: 'Включить автопродление', iconName: 'arrow.triangle.2.circlepath' },
              { id: 'promotions', label: 'Активные продвижения', iconName: 'bolt' },
              { id: 'deactivate', label: 'Деактивировать', iconName: 'trash', destructive: true },
            ],
          })}
        />
      </View>
    </WithProviders>
  ),
  AdvertisementStatusesModalOpen: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <AdvertisementScreenView
          {...buildProps({
            statusListModalVisible: true,
            statusListItems: [
              { id: 'all', label: 'Все объявления', count: 2 },
              { id: 'active', label: 'Активные', count: 1 },
              { id: 'unpublished', label: 'Неопубликованные', count: 0 },
              { id: 'moderation', label: 'На модерации', count: 1 },
              { id: 'archive', label: 'Архив', count: 0 },
            ],
          })}
        />
      </View>
    </WithProviders>
  ),
  DeactivateConfirmModalOpen: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <AdvertisementScreenView
          {...buildProps({
            deactivateModalVisible: true,
          })}
        />
      </View>
    </WithProviders>
  ),
};
