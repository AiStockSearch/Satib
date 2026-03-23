import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

jest.mock('@/wrapper/AppHeader/parts/AppHeaderShell', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    AppHeaderShell: ({ children, testID, style }: { children: React.ReactNode; testID?: string; style?: unknown }) =>
      React.createElement(View, { testID, style }, children),
  };
});

jest.mock('expo-symbols', () => {
  const React = require('react');
  const { View } = require('react-native');
  return { SymbolView: () => React.createElement(View) };
});

jest.mock('react-native-safe-area-context', () => ({
  ...jest.requireActual('react-native-safe-area-context'),
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));

import { HomeRecommendationsGrid } from './HomeRecommendationsGrid';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import type { HomeSectionItem } from '@/screens/Home/Home.types';

function renderWithI18n(ui: React.ReactElement) {
  return render(<LinguiProvider>{ui}</LinguiProvider>);
}

const items: HomeSectionItem[] = [
  { id: 'x', title: 'X', subtitle: 'sx', priceText: '' },
  { id: 'y', title: 'Y', subtitle: 'sy', priceText: '' },
];

describe('HomeRecommendationsGrid', () => {
  it('renders title, grid and cards', () => {
    const { getByText, getByTestId } = renderWithI18n(
      <HomeRecommendationsGrid title='Рекомендации' items={items} onPressItem={() => undefined} />
    );

    expect(getByTestId('home-recommendations-grid')).toBeTruthy();
    expect(getByTestId('home-recommendations-grid-list')).toBeTruthy();
    expect(getByText('Рекомендации')).toBeTruthy();
    expect(getByTestId('home-offer-card-x')).toBeTruthy();
  });

  it('calls onPressItem', () => {
    const onPressItem = jest.fn();
    const { getByTestId } = renderWithI18n(
      <HomeRecommendationsGrid title='T' items={items} onPressItem={onPressItem} />
    );

    fireEvent.press(getByTestId('home-offer-card-y'));
    expect(onPressItem).toHaveBeenCalledWith(items[1]);
  });

  it('renders section header style when titlePresentation is sectionHeader', () => {
    const { getByTestId } = renderWithI18n(
      <HomeRecommendationsGrid
        title='Рекомендации'
        items={items}
        onPressItem={() => undefined}
        titlePresentation='sectionHeader'
      />
    );

    expect(getByTestId('home-section-header')).toBeTruthy();
  });
});
