import React from 'react';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { appRestyleThemeLight } from '@/theme/restyleTheme';
import type { AdvertisementItemModel, AdvertisementViewProps } from '@/types/advertisementScreen.types';

import { AdvertisementScreenView } from './Advertisement.screen';
import { ADVERTISEMENT_CARD_SPEC_SAMPLES } from './advertisementCardStatusSpec';

const noop = () => undefined;
const noopId = (_id: string) => undefined;
const noopStr = (_: string) => undefined;

/** Две карточки для компактного экрана; полный набор из пяти статусов — в `AdvertisementScreenListItem.fixture`. */
const sampleItems: AdvertisementItemModel[] = [
  ADVERTISEMENT_CARD_SPEC_SAMPLES[0]!,
  { ...ADVERTISEMENT_CARD_SPEC_SAMPLES[2]!, id: 'ad-moderation-demo' },
];

function buildProps(overrides: Partial<AdvertisementViewProps> = {}): AdvertisementViewProps {
  return {
    screenBg: appRestyleThemeLight.colors.advertisementScreenCanvas,
    headerTitle: 'Мои объявления',
    cartCount: 0,
    filterLabel: 'Сортировать по',
    adListSearchPlaceholder: 'Название или город',
    sortModalVisible: false,
    onOpenSortModal: noop,
    onCloseSortModal: noop,
    titleSearchValue: '',
    onTitleSearchChange: noopStr,
    onCloseTitleSearchModal: noop,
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
        <AdvertisementScreenView {...buildProps({ items: [sampleItems[0]!], cartCount: 0 })} />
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
