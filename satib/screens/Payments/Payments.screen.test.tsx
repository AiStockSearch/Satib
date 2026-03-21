/// <reference types="jest" />

import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';

import { PaymentsView } from './Payments.screen';
import type { PaymentItemModel, PaymentsViewProps } from './Payments.types';

jest.mock('expo-symbols', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    SymbolView: () => React.createElement(View),
  };
});

jest.mock('@/components/AppHeader', () => {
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

function buildProps(overrides: Partial<PaymentsViewProps> = {}): PaymentsViewProps {
  const items: PaymentItemModel[] = [
    {
      id: '1',
      title: 'Оплата',
      amountText: '-100 сум',
      amountColor: '#B46B78',
      balanceText: '0 сум',
      orderNumberText: '№ 1',
      dateText: '01.01.2025',
    },
  ];

  return {
    screenBg: '#F3F4F6',
    headerTitle: 'Платежи',
    filterLabel: 'Сортировать по',
    items,
    onPressBack: jest.fn(),
    onPressFilter: jest.fn(),
    onPressSearch: jest.fn(),
    ...overrides,
  };
}

describe('PaymentsView', () => {
  it('renders root testID and list item title', () => {
    const { getByTestId, getByText } = render(
      <LinguiProvider>
        <PaymentsView {...buildProps()} />
      </LinguiProvider>
    );

    expect(getByTestId('payments-screen')).toBeTruthy();
    expect(getByText('Оплата')).toBeTruthy();
  });

  it('invokes onPressFilter and onPressSearch', () => {
    const onPressFilter = jest.fn();
    const onPressSearch = jest.fn();

    const { getByTestId } = render(
      <LinguiProvider>
        <PaymentsView {...buildProps({ onPressFilter, onPressSearch })} />
      </LinguiProvider>
    );

    fireEvent.press(getByTestId('payments-filter'));
    fireEvent.press(getByTestId('payments-search'));

    expect(onPressFilter).toHaveBeenCalledTimes(1);
    expect(onPressSearch).toHaveBeenCalledTimes(1);
  });

  it('invokes onPressBack from header', () => {
    const onPressBack = jest.fn();

    const { getByLabelText } = render(
      <LinguiProvider>
        <PaymentsView {...buildProps({ onPressBack })} />
      </LinguiProvider>
    );

    fireEvent.press(getByLabelText('Назад'));
    expect(onPressBack).toHaveBeenCalledTimes(1);
  });
});
