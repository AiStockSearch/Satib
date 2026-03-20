/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { render } from '@testing-library/react-native';

import { AdvertisementCountsRow } from './AdvertisementCountsRow';

jest.mock('expo-symbols', () => ({
  SymbolView: () => null,
}));

describe('AdvertisementCountsRow', () => {
  it('renders all count values', () => {
    const { getByText } = render(
      <AdvertisementCountsRow counts={{ views: 11, likes: 10, messages: 9, comments: 8, saves: 7 }} />
    );

    expect(getByText('11')).toBeTruthy();
    expect(getByText('10')).toBeTruthy();
    expect(getByText('9')).toBeTruthy();
    expect(getByText('8')).toBeTruthy();
    expect(getByText('7')).toBeTruthy();
  });

  it('supports zero counts', () => {
    const { getAllByText } = render(
      <AdvertisementCountsRow counts={{ views: 0, likes: 0, messages: 0, comments: 0, saves: 0 }} />
    );

    expect(getAllByText('0')).toHaveLength(5);
  });
});
