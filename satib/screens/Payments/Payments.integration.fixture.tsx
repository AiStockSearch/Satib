import React from 'react';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { LinguiProvider } from '@/i18n/LinguiProvider';

import { appRestyleThemeLight } from '@/theme/restyleTheme';

import { PaymentsView } from './Payments.screen';
import type { PaymentItemModel, PaymentsViewProps } from './Payments.types';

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
    selectedSortId: 'new',
    items: sampleItems,
    searchValue: '',
    searchModalVisible: false,
    isRefreshing: false,
    isLoadingMore: false,
    onPressBack: () => undefined,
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
      <LinguiProvider>{children}</LinguiProvider>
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
};
