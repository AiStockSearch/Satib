/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { AppRestyleProvider } from '@/theme';

import { AdvertisementHeader } from './AdvertisementHeader';

jest.mock('expo-symbols', () => ({
  SymbolView: () => null,
}));

function renderHeader(ui: React.ReactElement) {
  return render(<AppRestyleProvider forcedScheme='light'>{ui}</AppRestyleProvider>);
}

describe('AdvertisementHeader', () => {
  it('renders title and cart count', () => {
    const { getByText, getByTestId } = renderHeader(
      <AdvertisementHeader headerTitle='Объявления' cartCount={7} onPressBack={() => undefined} />
    );

    expect(getByTestId('advertisement-header')).toBeTruthy();
    expect(getByText('Объявления')).toBeTruthy();
    expect(getByText('7')).toBeTruthy();
  });

  it('calls onPressBack', () => {
    const onPressBack = jest.fn();
    const { getByTestId } = renderHeader(
      <AdvertisementHeader headerTitle='Объявления' cartCount={0} onPressBack={onPressBack} />
    );

    fireEvent.press(getByTestId('advertisement-back'));
    expect(onPressBack).toHaveBeenCalledTimes(1);
  });
});
