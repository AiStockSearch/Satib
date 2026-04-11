import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';

import { HomeHeroCarousel } from './HomeHeroCarousel';

import type { HomeSectionItem } from '@/screens/Home/Home.types';

const items: HomeSectionItem[] = [
  { id: 's1', title: 'A', subtitle: 'a' },
  { id: 's2', title: 'B', subtitle: 'b' },
  { id: 's3', title: 'C', subtitle: 'c' },
];

function renderWithLingui(ui: React.ReactElement) {
  return render(<LinguiProvider>{ui}</LinguiProvider>);
}

describe('HomeHeroCarousel', () => {
  it('renders title, list, cards and dots', () => {
    const { getByText, getByTestId } = renderWithLingui(
      <HomeHeroCarousel testLayoutWidth={390} title='Hero' items={items} onPressItem={() => undefined} />
    );

    expect(getByTestId('home-hero-carousel')).toBeTruthy();
    expect(getByTestId('home-hero-carousel-list')).toBeTruthy();
    expect(getByText('Hero')).toBeTruthy();
    expect(getByTestId('home-offer-card-s1')).toBeTruthy();
    expect(getByTestId('home-hero-carousel-dot-0')).toBeTruthy();
    expect(getByTestId('home-hero-carousel-dot-2')).toBeTruthy();
  });

  it('calls onPressItem when card pressed', () => {
    const onPressItem = jest.fn();
    const { getByTestId } = renderWithLingui(
      <HomeHeroCarousel testLayoutWidth={390} items={items} onPressItem={onPressItem} />
    );

    fireEvent.press(getByTestId('home-offer-card-s2'));
    expect(onPressItem).toHaveBeenCalledWith(items[1]);
  });

  it('updates active dot on momentum scroll', () => {
    const { getByTestId } = renderWithLingui(
      <HomeHeroCarousel testLayoutWidth={390} items={items} onPressItem={() => undefined} />
    );

    const list = getByTestId('home-hero-carousel-list');
    expect(getByTestId('home-hero-carousel-dot-0')).toHaveStyle({ width: 18 });

    fireEvent(list, 'onMomentumScrollEnd', {
      nativeEvent: {
        contentOffset: { x: 390, y: 0 },
        contentSize: { width: 390 * 3, height: 200 },
        layoutMeasurement: { width: 390, height: 200 },
      },
    });

    expect(getByTestId('home-hero-carousel-dot-1')).toHaveStyle({ width: 18 });
  });

  it('renders empty list without dots', () => {
    const { queryByTestId, getByTestId } = renderWithLingui(
      <HomeHeroCarousel testLayoutWidth={390} items={[]} onPressItem={() => undefined} />
    );

    expect(getByTestId('home-hero-carousel-list')).toBeTruthy();
    expect(queryByTestId('home-hero-carousel-dot-0')).toBeNull();
  });
});
