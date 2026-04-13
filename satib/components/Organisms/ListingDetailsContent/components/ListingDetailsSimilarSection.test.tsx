import React from 'react';
import { fireEvent } from '@testing-library/react-native';

import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

import { ListingDetailsSimilarSection } from './ListingDetailsSimilarSection';

jest.mock('expo-symbols', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    SymbolView: ({ testID }: { testID?: string }) => React.createElement(View, { testID }),
  };
});

const baseItem = {
  id: 'sim-1',
  title: 'Similar title',
  priceText: '100',
  locationText: 'City',
  imageUri: 'https://example.com/a.jpg',
  isFavorite: false,
};

describe('ListingDetailsSimilarSection', () => {
  it('calls onToggleSimilarFavorite when heart is pressed', () => {
    const onToggleSimilarFavorite = jest.fn();
    const onPressSimilarItem = jest.fn();

    const screen = renderWithRestyle(
      <ListingDetailsSimilarSection
        similarTitle='Similar'
        emptyMessage='Empty'
        similarItems={[baseItem]}
        onPressSimilarItem={onPressSimilarItem}
        onToggleSimilarFavorite={onToggleSimilarFavorite}
        similarFavoriteAddA11yLabel='Add'
        similarFavoriteRemoveA11yLabel='Remove'
      />
    );

    fireEvent.press(screen.getByTestId('details-similar-favorite-sim-1'));
    expect(onToggleSimilarFavorite).toHaveBeenCalledTimes(1);
    expect(onToggleSimilarFavorite).toHaveBeenCalledWith('sim-1');
    expect(onPressSimilarItem).not.toHaveBeenCalled();
  });

  it('does not render heart when readOnly', () => {
    const screen = renderWithRestyle(
      <ListingDetailsSimilarSection
        similarTitle='Similar'
        emptyMessage='Empty'
        similarItems={[baseItem]}
        onPressSimilarItem={jest.fn()}
        onToggleSimilarFavorite={jest.fn()}
        readOnly
      />
    );

    expect(screen.queryByTestId('details-similar-favorite-sim-1')).toBeNull();
  });

  it('does not render heart when onToggleSimilarFavorite is omitted', () => {
    const screen = renderWithRestyle(
      <ListingDetailsSimilarSection
        similarTitle='Similar'
        emptyMessage='Empty'
        similarItems={[baseItem]}
        onPressSimilarItem={jest.fn()}
      />
    );

    expect(screen.queryByTestId('details-similar-favorite-sim-1')).toBeNull();
  });
});
