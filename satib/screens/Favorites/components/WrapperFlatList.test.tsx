import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import type { FavoritesViewModel } from '../Favorites.types';
import { WrapperFlatList } from './WrapperFlatList';

function renderWithLingui(ui: React.ReactElement) {
  return render(ui, { wrapper: ({ children }) => <LinguiProvider>{children}</LinguiProvider> });
}

jest.mock('./FavoriteCard', () => {
  const React = require('react');
  const { View } = require('react-native');
  return { FavoriteCard: () => <View testID='favorite-card' /> };
});

jest.mock('./SavedSearchCard', () => {
  const React = require('react');
  const { View } = require('react-native');
  return { SavedSearchCard: () => <View testID='saved-search-card' /> };
});

jest.mock('./FavoritesEmptyState', () => {
  const React = require('react');
  const { View } = require('react-native');
  return { FavoritesEmptyState: () => <View testID='favorites-empty' /> };
});

const baseVm: FavoritesViewModel = {
  headerTitle: 'Избранное',
  tabs: [
    { key: 'favorites', label: 'Избранное', count: 1 },
    { key: 'savedSearches', label: 'Сохраненные', count: 1 },
  ],
  activeTab: 'favorites',
  favoriteItems: [{ id: 'f1', imageUri: '', priceText: '1', title: 'T', subtitle: 'S', isLiked: true }],
  savedSearchItems: [
    {
      id: 's1',
      sourceQuery: 'q',
      query: 'q',
      categoryLabel: 'cat',
      categoryPath: 'path',
      sortByLabel: 'sort',
      sortLabel: 'label',
      resultBadgeText: 'badge',
      resultBadgeTone: 'muted',
      emailNotifyLabel: 'email',
      emailEnabled: false,
    },
  ],
  clearFiltersLabel: 'Очистить',
  emptyFavoritesTitle: 'Пусто',
  emptyFavoritesSubtitle: 'Нет данных',
  emptySavedSearchesTitle: 'Пусто',
  emptySavedSearchesSubtitle: 'Нет данных',
};

describe('WrapperFlatList', () => {
  it('renders favorites list when active tab is favorites', () => {
    const { getByTestId } = renderWithLingui(
      <WrapperFlatList
        vm={baseVm}
        onToggleLike={() => undefined}
        onPressFavoriteItem={() => undefined}
        onRemoveSavedSearch={() => undefined}
        onClearSavedSearches={() => undefined}
        onPressSavedSearch={() => undefined}
        footerSpace={{ height: 10 }}
      />
    );
    expect(getByTestId('favorite-card')).toBeTruthy();
  });

  it('renders saved list and clear button action', () => {
    const onClearSavedSearches = jest.fn();
    const { getByTestId } = renderWithLingui(
      <WrapperFlatList
        vm={{ ...baseVm, activeTab: 'savedSearches' }}
        onToggleLike={() => undefined}
        onPressFavoriteItem={() => undefined}
        onRemoveSavedSearch={() => undefined}
        onClearSavedSearches={onClearSavedSearches}
        onPressSavedSearch={() => undefined}
        footerSpace={{ height: 10 }}
      />
    );
    expect(getByTestId('saved-search-card')).toBeTruthy();
    fireEvent.press(getByTestId('saved-search-clear-all'));
    expect(onClearSavedSearches).toHaveBeenCalledTimes(1);
  });
});
