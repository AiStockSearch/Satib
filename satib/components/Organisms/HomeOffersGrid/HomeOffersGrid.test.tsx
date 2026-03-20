import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { HomeOffersGrid } from './HomeOffersGrid';

import type { HomeSectionItem } from '@/screens/Home/Home.types';

const items: HomeSectionItem[] = [
  { id: 'a', title: 'TA', subtitle: 'sa' },
  { id: 'b', title: 'TB', subtitle: 'sb' },
];

describe('HomeOffersGrid', () => {
  it('renders title, grid and cards', () => {
    const { getByText, getByTestId } = render(
      <HomeOffersGrid title='Каталог' items={items} onPressItem={() => undefined} />
    );

    expect(getByTestId('home-offers-grid')).toBeTruthy();
    expect(getByTestId('home-offers-grid-list')).toBeTruthy();
    expect(getByText('Каталог')).toBeTruthy();
    expect(getByTestId('home-offer-card-a')).toBeTruthy();
    expect(getByTestId('home-offer-card-b')).toBeTruthy();
  });

  it('calls onPressItem', () => {
    const onPressItem = jest.fn();
    const { getByTestId } = render(<HomeOffersGrid title='T' items={items} onPressItem={onPressItem} />);

    fireEvent.press(getByTestId('home-offer-card-b'));
    expect(onPressItem).toHaveBeenCalledWith(items[1]);
  });

  it('handles empty items', () => {
    const { getByTestId, queryByTestId } = render(
      <HomeOffersGrid title='Пусто' items={[]} onPressItem={() => undefined} />
    );

    expect(getByTestId('home-offers-grid-list')).toBeTruthy();
    expect(queryByTestId('home-offer-card-a')).toBeNull();
  });
});
