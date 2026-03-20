import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { HomeFeaturedHorizontal } from './HomeFeaturedHorizontal';

import type { HomeSectionItem } from '@/screens/Home/Home.types';

const items: HomeSectionItem[] = [
  { id: 'a', title: 'Title A', subtitle: 'Sub A' },
  { id: 'b', title: 'Title B', subtitle: 'Sub B', badge: 'New' },
];

describe('HomeFeaturedHorizontal', () => {
  it('renders title, list and featured cards', () => {
    const { getByText, getByTestId } = render(
      <HomeFeaturedHorizontal title='Подборка' items={items} onPressItem={() => undefined} />
    );

    expect(getByTestId('home-featured-horizontal')).toBeTruthy();
    expect(getByTestId('home-featured-horizontal-list')).toBeTruthy();
    expect(getByText('Подборка')).toBeTruthy();
    expect(getByTestId('home-offer-card-a')).toBeTruthy();
    expect(getByTestId('home-offer-card-b')).toBeTruthy();
    expect(getByText('Title A')).toBeTruthy();
    expect(getByText('New')).toBeTruthy();
  });

  it('calls onPressItem with tapped item', () => {
    const onPressItem = jest.fn();
    const { getByTestId } = render(
      <HomeFeaturedHorizontal title='T' items={items} onPressItem={onPressItem} />
    );

    fireEvent.press(getByTestId('home-offer-card-b'));
    expect(onPressItem).toHaveBeenCalledTimes(1);
    expect(onPressItem).toHaveBeenCalledWith(items[1]);
  });

  it('renders empty list without crashing', () => {
    const { getByTestId, queryByTestId, getByText } = render(
      <HomeFeaturedHorizontal title='Пусто' items={[]} onPressItem={() => undefined} />
    );

    expect(getByText('Пусто')).toBeTruthy();
    expect(getByTestId('home-featured-horizontal-list')).toBeTruthy();
    expect(queryByTestId('home-offer-card-a')).toBeNull();
  });
});
