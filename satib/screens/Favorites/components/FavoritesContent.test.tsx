import React from 'react';
import { render } from '@testing-library/react-native';

import type { FavoritesViewModel } from '../Favorites.types';
import { FavoritesContent } from './FavoritesContent';

jest.mock('react-native-safe-area-context', () => {
  const actual = jest.requireActual('react-native-safe-area-context');
  return {
    ...actual,
    useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
  };
});

jest.mock('./FavoritesHeader', () => {
  const React = require('react');
  const { View } = require('react-native');
  return { FavoritesHeader: () => <View testID='favorites-header' /> };
});

jest.mock('./FavoritesTabs', () => {
  const React = require('react');
  const { View } = require('react-native');
  return { FavoritesTabs: () => <View testID='favorites-tabs' /> };
});

jest.mock('./WrapperFlatList', () => {
  const React = require('react');
  const { View } = require('react-native');
  return { WrapperFlatList: () => <View testID='favorites-wrapper-flatlist' /> };
});

describe('FavoritesContent', () => {
  it('renders header, tabs and content list wrapper', () => {
    const vm: FavoritesViewModel = {
      headerTitle: 'Избранное',
      tabs: [
        { key: 'favorites', label: 'Избранное', count: 0 },
        { key: 'savedSearches', label: 'Сохраненные', count: 0 },
      ],
      activeTab: 'favorites' as const,
      favoriteItems: [],
      savedSearchItems: [],
      clearFiltersLabel: 'Очистить',
      emptyFavoritesTitle: 'Пусто',
      emptyFavoritesSubtitle: 'Нет',
      emptySavedSearchesTitle: 'Пусто',
      emptySavedSearchesSubtitle: 'Нет',
    };

    const { getByTestId } = render(
      <FavoritesContent
        vm={vm}
        onSelectTab={() => undefined}
        onToggleLike={() => undefined}
        onPressFavoriteItem={() => undefined}
        onRemoveSavedSearch={() => undefined}
        onClearSavedSearches={() => undefined}
        onPressSavedSearch={() => undefined}
      />
    );

    expect(getByTestId('favorites-header')).toBeTruthy();
    expect(getByTestId('favorites-tabs')).toBeTruthy();
    expect(getByTestId('favorites-wrapper-flatlist')).toBeTruthy();
  });
});
