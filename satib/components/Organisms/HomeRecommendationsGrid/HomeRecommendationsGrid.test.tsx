import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { HomeRecommendationsGrid } from './HomeRecommendationsGrid';

import type { HomeSectionItem } from '@/screens/Home/Home.types';

const items: HomeSectionItem[] = [
  { id: 'x', title: 'X', subtitle: 'sx' },
  { id: 'y', title: 'Y', subtitle: 'sy' },
];

describe('HomeRecommendationsGrid', () => {
  it('renders title, grid and cards', () => {
    const { getByText, getByTestId } = render(
      <HomeRecommendationsGrid title='Рекомендации' items={items} onPressItem={() => undefined} />
    );

    expect(getByTestId('home-recommendations-grid')).toBeTruthy();
    expect(getByTestId('home-recommendations-grid-list')).toBeTruthy();
    expect(getByText('Рекомендации')).toBeTruthy();
    expect(getByTestId('home-offer-card-x')).toBeTruthy();
  });

  it('calls onPressItem', () => {
    const onPressItem = jest.fn();
    const { getByTestId } = render(
      <HomeRecommendationsGrid title='T' items={items} onPressItem={onPressItem} />
    );

    fireEvent.press(getByTestId('home-offer-card-y'));
    expect(onPressItem).toHaveBeenCalledWith(items[1]);
  });
});
