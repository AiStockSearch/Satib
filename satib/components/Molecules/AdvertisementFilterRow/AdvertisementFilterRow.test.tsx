/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { AppRestyleProvider } from '@/theme';

import { AdvertisementFilterRow } from './AdvertisementFilterRow';

jest.mock('expo-symbols', () => ({
  SymbolView: () => null,
}));

function renderRow(ui: React.ReactElement) {
  return render(<AppRestyleProvider forcedScheme='light'>{ui}</AppRestyleProvider>);
}

describe('AdvertisementFilterRow', () => {
  it('renders filter label', () => {
    const { getByText, getByTestId } = renderRow(
      <AdvertisementFilterRow
        filterLabel='Активные'
        onPressFilter={() => undefined}
        onPressSearch={() => undefined}
      />
    );

    expect(getByTestId('advertisement-filter')).toBeTruthy();
    expect(getByText('Активные')).toBeTruthy();
  });

  it('calls actions on button presses', () => {
    const onPressFilter = jest.fn();
    const onPressSearch = jest.fn();
    const { getByTestId } = renderRow(
      <AdvertisementFilterRow
        filterLabel='Все'
        onPressFilter={onPressFilter}
        onPressSearch={onPressSearch}
      />
    );

    fireEvent.press(getByTestId('advertisement-filter-left'));
    fireEvent.press(getByTestId('advertisement-search'));
    expect(onPressFilter).toHaveBeenCalledTimes(1);
    expect(onPressSearch).toHaveBeenCalledTimes(1);
  });
});
