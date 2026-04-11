/// <reference types="jest" />

import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { AppRestyleProvider } from '@/theme';
import { appRestyleThemeLight } from '@/theme/restyleTheme';
import { EMPTY_PAYMENTS_SEARCH_CRITERIA } from './Payments.types';

import { PaymentsView } from './Payments.screen';

const L = appRestyleThemeLight.colors;
import type { PaymentItemModel, PaymentsViewProps } from './Payments.types';

jest.mock('expo-symbols', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    SymbolView: () => React.createElement(View),
  };
});

jest.mock('@/wrapper/AppHeader', () => {
  const React = require('react');
  const { View, Pressable, Text } = require('react-native');
  return {
    AppHeader: ({
      title,
      canGoBack,
      onPressBack,
    }: {
      title: string;
      canGoBack?: boolean;
      onPressBack?: () => void;
    }) => (
      <View testID='payments-mock-header'>
        {canGoBack ? (
          <Pressable accessibilityRole='button' accessibilityLabel='Назад' onPress={onPressBack}>
            <Text>back</Text>
          </Pressable>
        ) : null}
        <Text>{title}</Text>
      </View>
    ),
  };
});

jest.mock('@/components/Molecules/SortSelectWithSearch', () => {
  const React = require('react');
  const { Pressable, Text } = require('react-native');
  return {
    SortSelectWithSearch: ({
      onSelect,
      value,
    }: {
      onSelect: (id: string) => void;
      value: string;
    }) => (
      <Pressable testID='payments-filter' onPress={() => onSelect('old')}>
        <Text>{value}</Text>
      </Pressable>
    ),
  };
});

jest.mock('@/components/Modal/PaymentsSearchModal', () => ({ PaymentsSearchModal: () => null }));

function buildProps(overrides: Partial<PaymentsViewProps> = {}): PaymentsViewProps {
  const items: PaymentItemModel[] = [
    {
      id: '1',
      title: 'Оплата',
      amountText: '-100 сум',
      amountColor: L.errorPrimary,
      balanceText: '0 сум',
      orderNumberText: '№ 1',
      dateText: '01.01.2025',
    },
  ];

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
    items,
    searchCriteria: EMPTY_PAYMENTS_SEARCH_CRITERIA,
    searchModalVisible: false,
    hasActiveSearch: false,
    searchSummaryText: undefined,
    isInitialLoading: false,
    isError: false,
    onPressBack: jest.fn(),
    onSelectSorting: jest.fn(),
    onPressSearch: jest.fn(),
    onCloseSearchModal: jest.fn(),
    onApplySearch: jest.fn(),
    onPressItem: jest.fn(),
    isRefreshing: false,
    isLoadingMore: false,
    emptyTitle: 'Пусто',
    emptySubtitle: 'Нет данных',
    errorTitle: 'Ошибка',
    errorSubtitle: 'Повторите',
    retryLabel: 'Повторить',
    onRefresh: jest.fn(),
    onLoadMore: jest.fn(),
    ...overrides,
  };
}

function renderPayments(ui: React.ReactElement) {
  return render(
    <LinguiProvider>
      <AppRestyleProvider forcedScheme='light'>{ui}</AppRestyleProvider>
    </LinguiProvider>
  );
}

describe('PaymentsView', () => {
  it('renders root testID and list item title', () => {
    const { getByTestId, getByText } = renderPayments(<PaymentsView {...buildProps()} />);

    expect(getByTestId('payments-screen')).toBeTruthy();
    expect(getByText('Оплата')).toBeTruthy();
  });

  it('invokes onSelectSorting and onPressSearch', () => {
    const onSelectSorting = jest.fn();
    const onPressSearch = jest.fn();

    const { getByTestId } = renderPayments(
      <PaymentsView {...buildProps({ onSelectSorting, onPressSearch })} />
    );

    fireEvent.press(getByTestId('payments-filter'));
    fireEvent.press(getByTestId('payments-search'));

    expect(onSelectSorting).toHaveBeenCalledWith('old');
    expect(onPressSearch).toHaveBeenCalledTimes(1);
  });

  it('invokes onPressBack from header', () => {
    const onPressBack = jest.fn();

    const { getByLabelText } = renderPayments(<PaymentsView {...buildProps({ onPressBack })} />);

    fireEvent.press(getByLabelText('Назад'));
    expect(onPressBack).toHaveBeenCalledTimes(1);
  });

  it('renders active search summary when search is applied', () => {
    const { getByTestId } = renderPayments(
      <PaymentsView
        {...buildProps({
          hasActiveSearch: true,
          searchSummaryText: 'Поиск активен: 2',
        })}
      />
    );

    expect(getByTestId('payments-search-active-summary')).toBeTruthy();
  });
});
