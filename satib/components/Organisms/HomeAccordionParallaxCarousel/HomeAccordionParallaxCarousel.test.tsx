import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

jest.mock('react-native-reanimated', () => ({
  __esModule: true,
  default: {},
  useSharedValue: (initial: number) => ({ value: initial }),
  interpolate: (_value: number, _inputRange: number[], outputRange: number[]) =>
    outputRange[Math.min(2, outputRange.length - 1)] ?? 0,
  Extrapolation: { CLAMP: 'clamp' },
}));

jest.mock('react-native-reanimated-carousel', () => {
  const React = require('react');
  const { View } = require('react-native');

  function MockCarousel({
    data,
    renderItem,
  }: {
    data: Array<{ id: string }>;
    renderItem: (args: { item: (typeof data)[number]; index: number }) => React.ReactNode;
  }) {
    return (
      <View testID='home-accordion-carousel-mock'>
        {data.map((item, index) => (
          <View key={item.id}>{renderItem({ item, index })}</View>
        ))}
      </View>
    );
  }

  return { __esModule: true, default: MockCarousel };
});

import type { HomeAccordionCardItem } from '@/components/Molecules/HomeAccordionCard/HomeAccordionCard';

import { HomeAccordionParallaxCarousel } from './HomeAccordionParallaxCarousel';

const items: HomeAccordionCardItem[] = [
  { id: 't1', title: 'A', subtitle: 'a' },
  { id: 't2', title: 'B', subtitle: 'b' },
];

describe('HomeAccordionParallaxCarousel', () => {
  it('renders carousel and items', () => {
    const { getByTestId } = render(
      <HomeAccordionParallaxCarousel items={items} onPressItem={() => undefined} />
    );

    expect(getByTestId('home-accordion-parallax-carousel')).toBeTruthy();
    expect(getByTestId('home-accordion-carousel-mock')).toBeTruthy();
    expect(getByTestId('home-accordion-item-t1')).toBeTruthy();
  });

  it('calls onPressItem when card pressed', () => {
    const onPressItem = jest.fn();
    const { getByTestId } = render(<HomeAccordionParallaxCarousel items={items} onPressItem={onPressItem} />);

    fireEvent.press(getByTestId('home-accordion-item-t2'));
    expect(onPressItem).toHaveBeenCalledWith(items[1]);
  });
});
