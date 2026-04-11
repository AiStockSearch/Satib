import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import type { HomeSectionItem } from '@/screens/Home/Home.types';

import { HomeFeaturedHorizontal } from './HomeFeaturedHorizontal';

function renderWithLingui(ui: React.ReactElement) {
  return render(ui, { wrapper: ({ children }) => <LinguiProvider>{children}</LinguiProvider> });
}

const items: HomeSectionItem[] = [
  { id: 'a', title: 'Title A', subtitle: 'Sub A' },
  { id: 'b', title: 'Title B', subtitle: 'Sub B', badge: 'New' },
];

describe('HomeFeaturedHorizontal', () => {
  it('renders list and featured cards without relying on title text', () => {
    const { getByText, getByTestId } = renderWithLingui(
      <HomeFeaturedHorizontal items={items} onPressItem={() => undefined} />
    );

    expect(getByTestId('home-featured-horizontal')).toBeTruthy();
    expect(getByTestId('home-featured-horizontal-list')).toBeTruthy();
    expect(getByTestId('home-offer-card-a')).toBeTruthy();
    expect(getByTestId('home-offer-card-b')).toBeTruthy();
    expect(getByText('Title A')).toBeTruthy();
    expect(getByText('New')).toBeTruthy();
  });

  it('calls onPressItem with tapped item', () => {
    const onPressItem = jest.fn();
    const { getByTestId } = renderWithLingui(<HomeFeaturedHorizontal items={items} onPressItem={onPressItem} />);

    fireEvent.press(getByTestId('home-offer-card-b'));
    expect(onPressItem).toHaveBeenCalledTimes(1);
    expect(onPressItem).toHaveBeenCalledWith(items[1]);
  });

  it('renders empty list without crashing', () => {
    const { getByTestId, queryByTestId } = renderWithLingui(
      <HomeFeaturedHorizontal items={[]} onPressItem={() => undefined} />
    );

    expect(getByTestId('home-featured-horizontal-list')).toBeTruthy();
    expect(queryByTestId('home-offer-card-a')).toBeNull();
  });
});
