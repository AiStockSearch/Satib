import React from 'react';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { appRestyleThemeLight } from '@/theme/restyleTheme';
import type { AdvertisementItemModel, AdvertisementViewProps } from '@/types/advertisementScreen.types';

import { AdvertisementScreenView } from '../Advertisement.screen';
import { ADVERTISEMENT_CARD_SPEC_SAMPLES } from '../advertisementCardStatusSpec';
import {
  ADVERTISEMENT_LIST_ITEM_ACTIONS_COPY_RU,
  ADVERTISEMENT_MODALS_CHROME_COPY_RU,
  ADVERTISEMENT_MY_ADS_EMPTY_STATE_COPY_RU,
} from '../advertisementScreenViewTestDefaults';

const noop = () => undefined;
const noopId = (_id: string) => undefined;
const noopStr = (_: string) => undefined;
const noopListingProduct = (_item: AdvertisementItemModel) => undefined;

const longSearchValue =
  'Очень длинный поисковый запрос для проверки модалки поиска и верстки: Ташкент Мирзо-Улугбекский район улица очень длинная';

/** Две карточки для компактного экрана; полный набор из пяти статусов — в `AdvertisementScreenListItem.fixture`. */
const sampleItems: AdvertisementItemModel[] = [
  ADVERTISEMENT_CARD_SPEC_SAMPLES[0]!,
  { ...ADVERTISEMENT_CARD_SPEC_SAMPLES[2]!, id: 'ad-moderation-demo' },
];

function buildManyItems(count: number): AdvertisementItemModel[] {
  return Array.from({ length: Math.max(0, count) }, (_, i) => {
    const base = ADVERTISEMENT_CARD_SPEC_SAMPLES[i % ADVERTISEMENT_CARD_SPEC_SAMPLES.length] ?? ADVERTISEMENT_CARD_SPEC_SAMPLES[0]!;
    return {
      ...base,
      id: `ad-many-${i + 1}`,
      title: `Очень длинное название объявления №${i + 1} — проверяем перенос и обрезку в карточке`,
      locationText: `Ташкент, район №${(i % 12) + 1}, улица с очень длинным названием ${(i % 20) + 1}`,
    };
  });
}

function buildProps(overrides: Partial<AdvertisementViewProps> = {}): AdvertisementViewProps {
  return {
    screenBg: appRestyleThemeLight.colors.advertisementScreenCanvas,
    headerTitle: 'Мои объявления',
    statusFilterBadgeCount: 0,
    listFooterTotalPrefix: 'Всего объявлений:',
    filterLabel: 'Сортировать по',
    adListSearchPlaceholder: 'Название или город',
    listItemActionsCopy: ADVERTISEMENT_LIST_ITEM_ACTIONS_COPY_RU,
    myAdsEmptyStateCopy: ADVERTISEMENT_MY_ADS_EMPTY_STATE_COPY_RU,
    modalsChromeCopy: ADVERTISEMENT_MODALS_CHROME_COPY_RU,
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
    onPressListingProduct: noopListingProduct,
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
        <AdvertisementScreenView {...buildProps({ items: [], statusFilterBadgeCount: 0 })} />
      </View>
    </WithProviders>
  ),
  SingleItem: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <AdvertisementScreenView {...buildProps({ items: [sampleItems[0]!], statusFilterBadgeCount: 0 })} />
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
                iconName: 'promotionPriceGlyph',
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

  TitleSearchModalOpen_LongQuery: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <AdvertisementScreenView
          {...buildProps({
            titleSearchModalVisible: true,
            titleSearchValue: longSearchValue,
          })}
        />
      </View>
    </WithProviders>
  ),

  LongHeaderTitleAndFilterDescription: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <AdvertisementScreenView
          {...buildProps({
            headerTitle: 'Мои объявления — очень длинный заголовок экрана для проверки переноса/обрезки',
            filterDescription: 'Сначала самые-самые новые из всех возможных вариантов сортировки (длинное описание)',
          })}
        />
      </View>
    </WithProviders>
  ),

  ManyItems_StressList: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <AdvertisementScreenView
          {...buildProps({
            items: buildManyItems(40),
            statusFilterBadgeCount: 1,
          })}
        />
      </View>
    </WithProviders>
  ),

  ListLoading: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <AdvertisementScreenView
          {...buildProps({
            items: [],
            isListLoading: true,
          })}
        />
      </View>
    </WithProviders>
  ),

  ListError_WithRetry: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <AdvertisementScreenView
          {...buildProps({
            items: [],
            listErrorText: 'Не удалось загрузить список. Проверьте подключение к интернету и попробуйте снова.',
            onRetryList: () => undefined,
          })}
        />
      </View>
    </WithProviders>
  ),
};
