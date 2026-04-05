import React from 'react';
import { Text } from 'react-native';
import { fireEvent, render } from '@testing-library/react-native';

import type { HomeAccordionCardItem } from '@/components/Molecules/HomeAccordionCard';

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

import { HomeAccordionBlock } from './HomeAccordionBlock';

const items: HomeAccordionCardItem[] = [
  { id: 't1', title: 'A', subtitle: 'a' },
  { id: 't2', title: 'B', subtitle: 'b' },
];

describe('HomeAccordionBlock', () => {
  it('returns null when there is no title, no items and no children (guard data at screen level)', () => {
    const { queryByTestId } = render(
      <HomeAccordionBlock items={[]} onPressItem={() => undefined} />
    );
    expect(queryByTestId('home-accordion-block')).toBeNull();
  });

  it('renders container without section header when only title is provided', () => {
    const { getByTestId, queryByTestId } = render(
      <HomeAccordionBlock title='Только заголовок' items={[]} onPressItem={() => undefined} />
    );
    expect(getByTestId('home-accordion-block')).toBeTruthy();
    expect(queryByTestId('home-section-header')).toBeNull();
    expect(queryByTestId('home-accordion-parallax-carousel')).toBeNull();
  });

  it('renders carousel items and block testID', () => {
    const { getByTestId } = render(
      <HomeAccordionBlock items={items} onPressItem={() => undefined} />
    );

    expect(getByTestId('home-accordion-block')).toBeTruthy();
    expect(getByTestId('home-accordion-carousel-mock')).toBeTruthy();
    expect(getByTestId('home-accordion-item-t1-1')).toBeTruthy();
    expect(getByTestId('home-accordion-item-t2-1')).toBeTruthy();
  });

  it('ignores title and still renders carousel items', () => {
    const { getByTestId, queryByTestId } = render(
      <HomeAccordionBlock title='Заголовок секции' items={items} onPressItem={() => undefined} />
    );
    expect(getByTestId('home-accordion-block')).toBeTruthy();
    expect(getByTestId('home-accordion-carousel-mock')).toBeTruthy();
    expect(queryByTestId('home-section-header')).toBeNull();
  });

  it('renders children below carousel', () => {
    const { getByTestId } = render(
      <HomeAccordionBlock items={items} onPressItem={() => undefined}>
        <Text testID='below-carousel'>extra</Text>
      </HomeAccordionBlock>
    );
    expect(getByTestId('below-carousel')).toBeTruthy();
  });

  it('calls onPressItem with item when card pressed', () => {
    const onPressItem = jest.fn();
    const { getByTestId } = render(<HomeAccordionBlock items={items} onPressItem={onPressItem} />);

    fireEvent.press(getByTestId('home-accordion-item-t2-1'));
    expect(onPressItem).toHaveBeenCalledTimes(1);
    expect(onPressItem).toHaveBeenCalledWith(expect.objectContaining({ title: 'B', subtitle: 'b' }));
  });
});
