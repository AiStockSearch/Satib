import React from 'react';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { AppRestyleProvider } from '@/theme';

import { appRestyleThemeLight } from '@/theme/restyleTheme';

import { PaymentsView } from './Payments.screen';
import {
  EMPTY_PAYMENTS_SEARCH_CRITERIA,
  type PaymentItemModel,
  type PaymentsViewProps,
} from './Payments.types';

const L = appRestyleThemeLight.colors;

const sampleItems: PaymentItemModel[] = [
  {
    id: '1',
    title: '7 дней продвижения/\nвыделение цветом/Reels',
    amountText: '-2 100 сум',
    amountColor: L.errorPrimary,
    balanceText: '210,56 сум',
    detailsTitle: 'Ноутбук Apple MacBook Air 13 Spa...',
    detailsTitleColor: L.highlightPrimary,
    validUntilText: 'Действует до 23:59 25.04.2025',
    orderNumberText: '№ 120122246',
    dateText: '18.04.2025',
  },
  {
    id: '2',
    title: 'Пополнение счёта',
    amountText: '2 100 сум',
    amountColor: L.foregroundSuccess,
    balanceText: '2 210,56 сум',
    orderNumberText: '№ 120122247',
    dateText: '18.04.2025',
  },
];

function makePayments(count: number, overrides: Partial<PaymentItemModel> = {}): PaymentItemModel[] {
  return Array.from({ length: Math.max(0, count) }, (_, i) => {
    const idx = i + 1;
    const isTopUp = idx % 3 === 0;
    const isPromo = idx % 3 === 1;
    return {
      id: `p-${idx}`,
      title: isPromo
        ? 'Продвижение: очень длинное название услуги / выделение цветом / Reels / подъем в топ — проверка переноса'
        : isTopUp
          ? 'Пополнение счёта'
          : 'Покупка услуги',
      amountText: isTopUp ? '2 100 сум' : '-2 100 сум',
      amountColor: isTopUp ? L.foregroundSuccess : L.errorPrimary,
      balanceText: `${210 + idx},56 сум`,
      detailsTitle: isPromo
        ? 'Очень длинное название объявления: Apple MacBook Air 13 (2024) — 16GB/512GB — Space Gray'
        : undefined,
      detailsTitleColor: isPromo ? L.highlightPrimary : undefined,
      validUntilText: isPromo ? `Действует до 23:59 25.04.${2020 + (idx % 6)}` : undefined,
      orderNumberText: `№ 1201222${String(40 + idx).padStart(2, '0')}`,
      dateText: `${String((idx % 28) + 1).padStart(2, '0')}.04.2025`,
      ...overrides,
    };
  });
}

function buildProps(overrides: Partial<PaymentsViewProps> = {}): PaymentsViewProps {
  return {
    screenBg: L.walletTopUpScreenCanvas,
    headerTitle: 'Платежи',
    filterLabel: 'Сортировать по',
    filterDescription: 'Новые',
    sortOptions: [
      { id: 'new', label: 'Новые' },
      { id: 'old', label: 'Старые' },
    ],
    sortModalVisible: false,
    sortModalCloseLabel: 'Закрыть',
    sortOptionTestIDPrefix: 'payments-filter-option',
    selectedSortId: 'new',
    items: sampleItems,
    searchCriteria: EMPTY_PAYMENTS_SEARCH_CRITERIA,
    searchModalVisible: false,
    hasActiveSearch: false,
    searchSummaryText: undefined,
    isInitialLoading: false,
    isError: false,
    isRefreshing: false,
    isLoadingMore: false,
    emptyTitle: 'Пусто',
    emptySubtitle: 'Нет данных',
    errorTitle: 'Ошибка',
    errorSubtitle: 'Повторите',
    retryLabel: 'Повторить',
    onPressBack: () => undefined,
    onPressOpenSortModal: () => undefined,
    onCloseSortModal: () => undefined,
    onSelectSorting: () => undefined,
    onPressSearch: () => undefined,
    onCloseSearchModal: () => undefined,
    onApplySearch: () => undefined,
    onPressItem: () => undefined,
    onRefresh: () => undefined,
    onLoadMore: () => undefined,
    ...overrides,
  };
}

function WithProviders({ children }: React.PropsWithChildren) {
  return (
    <SafeAreaProvider>
      <LinguiProvider>
        <AppRestyleProvider forcedScheme='light'>{children}</AppRestyleProvider>
      </LinguiProvider>
    </SafeAreaProvider>
  );
}

export default {
  Default: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <PaymentsView {...buildProps()} />
      </View>
    </WithProviders>
  ),
  EmptyList: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <PaymentsView {...buildProps({ items: [] })} />
      </View>
    </WithProviders>
  ),

  LongListForScroll: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <PaymentsView {...buildProps({ items: makePayments(40) })} />
      </View>
    </WithProviders>
  ),

  Refreshing: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <PaymentsView {...buildProps({ isRefreshing: true, items: makePayments(12) })} />
      </View>
    </WithProviders>
  ),

  LoadingMoreFooter: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <PaymentsView {...buildProps({ isLoadingMore: true, items: makePayments(20) })} />
      </View>
    </WithProviders>
  ),

  SearchModalOpen_LongQuery: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <PaymentsView
          {...buildProps({
            searchModalVisible: true,
            searchCriteria: {
              amountFrom: '1000',
              amountTo: '100000',
              dateFrom: '01.04.2025',
              dateTo: '30.04.2025',
              paymentNumber: '120122246',
              productQuery: 'MacBook',
            },
            hasActiveSearch: true,
            searchSummaryText: 'Поиск активен: 6',
            items: makePayments(12),
          })}
        />
      </View>
    </WithProviders>
  ),

  LongHeaderAndFilterText: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <PaymentsView
          {...buildProps({
            headerTitle: 'Платежи — очень длинный заголовок экрана для проверки обрезки и выравнивания в шапке',
            filterDescription: 'Сначала самые новые (очень длинное описание выбранной сортировки, чтобы проверить overflow)',
            items: makePayments(6),
          })}
        />
      </View>
    </WithProviders>
  ),
};
