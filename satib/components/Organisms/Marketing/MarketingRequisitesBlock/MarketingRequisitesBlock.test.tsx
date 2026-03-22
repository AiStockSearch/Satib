/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { render } from '@testing-library/react-native';

jest.mock('expo-clipboard', () => ({
  setStringAsync: jest.fn(() => Promise.resolve()),
}));

jest.mock('expo-symbols', () => ({
  SymbolView: 'SymbolView',
}));

jest.mock('@backpackapp-io/react-native-toast', () => {
  const toastFn = jest.fn();
  return {
    toast: Object.assign(toastFn, {
      success: jest.fn(),
      error: jest.fn(),
      loading: jest.fn(),
      dismiss: jest.fn(),
    }),
    ToastPosition: { BOTTOM: 2 },
    Toasts: () => null,
  };
});

import { MarketingRequisitesBlock } from './MarketingRequisitesBlock';

describe('MarketingRequisitesBlock', () => {
  it('renders title and rows', () => {
    const { getByText } = render(
      <MarketingRequisitesBlock
        title='Реквизиты'
        rows={[
          { label: 'ИНН', value: '9701048328' },
          { label: 'КПП', value: '770101001' },
        ]}
      />
    );

    expect(getByText('Реквизиты')).toBeTruthy();
    expect(getByText('ИНН')).toBeTruthy();
    expect(getByText('9701048328')).toBeTruthy();
  });

  it('renders with empty rows without crash', () => {
    const { getByText, queryByText, getByTestId } = render(
      <MarketingRequisitesBlock title='Реквизиты' rows={[]} testID='req-block' />
    );

    expect(getByText('Реквизиты')).toBeTruthy();
    expect(getByText('Недостаточно данных')).toBeTruthy();
    expect(
      getByText('Список реквизитов появится здесь, когда данные будут доступны.')
    ).toBeTruthy();
    expect(getByTestId('req-block-empty')).toBeTruthy();
    expect(queryByText('ИНН')).toBeNull();
  });

  it('supports long text values', () => {
    const longValue = 'Очень длинное значение реквизита для проверки стабильности отображения';
    const { getByText } = render(
      <MarketingRequisitesBlock title='Реквизиты' rows={[{ label: 'Адрес', value: longValue }]} />
    );

    expect(getByText('Адрес')).toBeTruthy();
    expect(getByText(longValue)).toBeTruthy();
  });

  it('passes testID to root container', () => {
    const { getByTestId } = render(
      <MarketingRequisitesBlock title='Реквизиты' rows={[]} testID='requisites-block' />
    );

    expect(getByTestId('requisites-block')).toBeTruthy();
  });

  it('renders duplicate labels safely', () => {
    const { getAllByText } = render(
      <MarketingRequisitesBlock
        title='Реквизиты'
        rows={[
          { label: 'ИНН', value: '111' },
          { label: 'ИНН', value: '222' },
        ]}
      />
    );

    expect(getAllByText('ИНН')).toHaveLength(2);
  });
});
