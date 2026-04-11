import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import type { HomeSectionItem } from '@/screens/Home/Home.types';

import { HomeOffersGrid } from './HomeOffersGrid';

function renderWithLingui(ui: React.ReactElement) {
  return render(ui, { wrapper: ({ children }) => <LinguiProvider>{children}</LinguiProvider> });
}

const items: HomeSectionItem[] = [
  { id: 'a', title: 'TA', subtitle: 'sa' },
  { id: 'b', title: 'TB', subtitle: 'sb' },
];

describe('HomeOffersGrid', () => {
  it('renders title, grid and cards', () => {
    const { getByText, getByTestId } = renderWithLingui(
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
    const { getByTestId } = renderWithLingui(<HomeOffersGrid title='T' items={items} onPressItem={onPressItem} />);

    fireEvent.press(getByTestId('home-offer-card-b'));
    expect(onPressItem).toHaveBeenCalledWith(items[1]);
  });

  it('handles empty items', () => {
    const { getByTestId, queryByTestId } = renderWithLingui(
      <HomeOffersGrid title='Пусто' items={[]} onPressItem={() => undefined} />
    );

    expect(getByTestId('home-offers-grid-list')).toBeTruthy();
    expect(queryByTestId('home-offer-card-a')).toBeNull();
  });
});
