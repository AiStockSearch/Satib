import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { FlatList } from 'react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import type { FavoritesViewModel } from '../Favorites.types';
import { WrapperFlatList } from './WrapperFlatList';

function renderWithLingui(ui: React.ReactElement) {
  return render(ui, { wrapper: ({ children }) => <LinguiProvider>{children}</LinguiProvider> });
}

const mockHomeOfferCardGrid = jest.fn();
const mockFavoritesEmptyState = jest.fn();

jest.mock('@/components/Molecules/HomeOfferCard', () => {
  const React = require('react');
  const { Pressable, View } = require('react-native');
  return {
    HomeOfferCardGrid: (props) => {
      mockHomeOfferCardGrid(props);
      const { testID, onPress, onPressFavorite } = props;
      return (
        <View testID={`${testID}-root`}>
          <Pressable testID={testID} onPress={onPress} />
          <Pressable testID={`${testID}-favorite`} onPress={onPressFavorite} />
        </View>
      );
    },
  };
});

jest.mock('./SavedSearchCard', () => {
  const React = require('react');
  const { Pressable, View } = require('react-native');
  return {
    SavedSearchCard: ({ item, onRemove, onPress }) => (
      <View testID='saved-search-card'>
        <Pressable testID='saved-search-card-press' onPress={() => onPress(item.id)} />
        <Pressable testID='saved-search-card-remove' onPress={() => onRemove(item.query)} />
      </View>
    ),
  };
});

jest.mock('./FavoritesEmptyState', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    FavoritesEmptyState: (props) => {
      mockFavoritesEmptyState(props);
      return <View testID='favorites-empty' />;
    },
  };
});

const baseVm: FavoritesViewModel = {
  headerTitle: 'Избранное',
  tabs: [
    { key: 'favorites', label: 'Избранное', count: 1 },
    { key: 'savedSearches', label: 'Сохраненные', count: 1 },
  ],
  activeTab: 'favorites',
  favoriteItems: [
    {
      id: 'f1',
      imageUri: 'https://img.example/legacy.png',
      images: ['https://img.example/1.png', 'https://img.example/2.png'],
      priceText: '1',
      title: 'T',
      subtitle: 'S',
      addressText: 'Dushanbe',
      promotionToneKey: 'active',
      isLiked: true,
    },
  ],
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
  beforeEach(() => {
    mockHomeOfferCardGrid.mockClear();
    mockFavoritesEmptyState.mockClear();
  });

  it('renders favorites list when active tab is favorites', () => {
    const { getByTestId, queryByTestId } = renderWithLingui(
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
    expect(getByTestId('home-offer-card-f1-root')).toBeTruthy();
    expect(queryByTestId('saved-search-card')).toBeNull();
    expect(queryByTestId('saved-search-clear-all')).toBeNull();
  });

  it('navigates to details on root card press', () => {
    const onToggleLike = jest.fn();
    const onPressFavoriteItem = jest.fn();
    const { getByTestId } = renderWithLingui(
      <WrapperFlatList
        vm={baseVm}
        onToggleLike={onToggleLike}
        onPressFavoriteItem={onPressFavoriteItem}
        onRemoveSavedSearch={() => undefined}
        onClearSavedSearches={() => undefined}
        onPressSavedSearch={() => undefined}
        footerSpace={{ height: 10 }}
      />
    );

    fireEvent.press(getByTestId('home-offer-card-f1'));
    expect(onPressFavoriteItem).toHaveBeenCalledWith('f1');
    expect(onPressFavoriteItem).toHaveBeenCalledTimes(1);
    expect(onToggleLike).not.toHaveBeenCalled();
  });

  it('does not navigate to details on favorite press', () => {
    const onToggleLike = jest.fn();
    const onPressFavoriteItem = jest.fn();
    const { getByTestId } = renderWithLingui(
      <WrapperFlatList
        vm={baseVm}
        onToggleLike={onToggleLike}
        onPressFavoriteItem={onPressFavoriteItem}
        onRemoveSavedSearch={() => undefined}
        onClearSavedSearches={() => undefined}
        onPressSavedSearch={() => undefined}
        footerSpace={{ height: 10 }}
      />
    );

    fireEvent.press(getByTestId('home-offer-card-f1-favorite'));

    expect(onToggleLike).toHaveBeenCalledWith('f1');
    expect(onToggleLike).toHaveBeenCalledTimes(1);
    expect(onPressFavoriteItem).not.toHaveBeenCalled();
  });

  it('keeps parity ordering stable and preserves card interaction contract', () => {
    const vmWithParityItems: FavoritesViewModel = {
      ...baseVm,
      favoriteItems: [
        {
          id: 'f1',
          imageUri: 'https://img.example/1.png',
          images: [],
          priceText: '1',
          title: 'One',
          subtitle: 'S1',
          addressText: 'A1',
          promotionToneKey: 'active',
          isLiked: true,
        },
        {
          id: 'f2',
          imageUri: 'https://img.example/2.png',
          images: [],
          priceText: '2',
          title: 'Two',
          subtitle: 'S2',
          addressText: 'A2',
          promotionToneKey: 'active',
          isLiked: false,
        },
        {
          id: 'f3',
          imageUri: 'https://img.example/3.png',
          images: [],
          priceText: '3',
          title: 'Three',
          subtitle: 'S3',
          addressText: 'A3',
          promotionToneKey: 'active',
          isLiked: true,
        },
        {
          id: 'f4',
          imageUri: 'https://img.example/4.png',
          images: [],
          priceText: '4',
          title: 'Four',
          subtitle: 'S4',
          addressText: 'A4',
          promotionToneKey: 'active',
          isLiked: false,
        },
      ],
    };
    const onToggleLike = jest.fn();
    const onPressFavoriteItem = jest.fn();

    const { getByTestId } = renderWithLingui(
      <WrapperFlatList
        vm={vmWithParityItems}
        onToggleLike={onToggleLike}
        onPressFavoriteItem={onPressFavoriteItem}
        onRemoveSavedSearch={() => undefined}
        onClearSavedSearches={() => undefined}
        onPressSavedSearch={() => undefined}
        footerSpace={{ height: 10 }}
      />
    );

    const renderedIds = mockHomeOfferCardGrid.mock.calls.map((call) => call[0]?.testID);
    expect(renderedIds).toEqual([
      'home-offer-card-f1',
      'home-offer-card-f3',
      'home-offer-card-f2',
      'home-offer-card-f4',
    ]);

    fireEvent.press(getByTestId('home-offer-card-f1'));
    fireEvent.press(getByTestId('home-offer-card-f1-favorite'));

    expect(onPressFavoriteItem).toHaveBeenCalledWith('f1');
    expect(onPressFavoriteItem).toHaveBeenCalledTimes(1);
    expect(onToggleLike).toHaveBeenCalledWith('f1');
    expect(onToggleLike).toHaveBeenCalledTimes(1);
  });

  it('forwards legacy and new display fields into HomeSectionItem shim', () => {
    renderWithLingui(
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

    const firstCallProps = mockHomeOfferCardGrid.mock.calls[0]?.[0];
    expect(firstCallProps).toBeTruthy();
    expect(firstCallProps.item).toEqual(
      expect.objectContaining({
        subtitle: 'S',
        priceText: '1',
        image: { uri: 'https://img.example/legacy.png' },
        images: ['https://img.example/1.png', 'https://img.example/2.png'],
        addressText: 'Dushanbe',
        promotionToneKey: 'active',
      })
    );
  });

  it('renders saved list and clear button action', () => {
    const onClearSavedSearches = jest.fn();
    const onPressSavedSearch = jest.fn();
    const onRemoveSavedSearch = jest.fn();
    const { getByTestId } = renderWithLingui(
      <WrapperFlatList
        vm={{ ...baseVm, activeTab: 'savedSearches' }}
        onToggleLike={() => undefined}
        onPressFavoriteItem={() => undefined}
        onRemoveSavedSearch={onRemoveSavedSearch}
        onClearSavedSearches={onClearSavedSearches}
        onPressSavedSearch={onPressSavedSearch}
        footerSpace={{ height: 10 }}
      />
    );
    expect(getByTestId('saved-search-card')).toBeTruthy();
    fireEvent.press(getByTestId('saved-search-card-press'));
    fireEvent.press(getByTestId('saved-search-card-remove'));
    fireEvent.press(getByTestId('saved-search-clear-all'));
    expect(onPressSavedSearch).toHaveBeenCalledWith('s1');
    expect(onRemoveSavedSearch).toHaveBeenCalledWith('q');
    expect(onClearSavedSearches).toHaveBeenCalledTimes(1);
  });

  it('wires pull-to-refresh when onRefreshFavorites is provided', () => {
    const onRefreshFavorites = jest.fn();
    const { UNSAFE_getByType } = renderWithLingui(
      <WrapperFlatList
        vm={baseVm}
        onToggleLike={() => undefined}
        onPressFavoriteItem={() => undefined}
        onRemoveSavedSearch={() => undefined}
        onClearSavedSearches={() => undefined}
        onPressSavedSearch={() => undefined}
        onRefreshFavorites={onRefreshFavorites}
        refreshingFavorites
        footerSpace={{ height: 10 }}
      />
    );

    const list = UNSAFE_getByType(FlatList);
    expect(list.props.refreshControl).toBeTruthy();
    list.props.refreshControl.props.onRefresh();
    expect(onRefreshFavorites).toHaveBeenCalledTimes(1);
    expect(list.props.refreshControl.props.refreshing).toBe(true);
  });

  it('passes different empty-state props for favorites and savedSearches tabs', () => {
    const emptyFavoritesVm: FavoritesViewModel = {
      ...baseVm,
      activeTab: 'favorites',
      favoriteItems: [],
      emptyFavoritesTitle: 'Нет избранного',
      emptyFavoritesSubtitle: 'Добавьте объявления',
    };
    const emptySavedVm: FavoritesViewModel = {
      ...baseVm,
      activeTab: 'savedSearches',
      savedSearchItems: [],
      emptySavedSearchesTitle: 'Нет сохраненных поисков',
      emptySavedSearchesSubtitle: 'Сохраните фильтр',
    };

    const first = renderWithLingui(
      <WrapperFlatList
        vm={emptyFavoritesVm}
        onToggleLike={() => undefined}
        onPressFavoriteItem={() => undefined}
        onRemoveSavedSearch={() => undefined}
        onClearSavedSearches={() => undefined}
        onPressSavedSearch={() => undefined}
        footerSpace={{ height: 10 }}
      />
    );
    expect(first.getByTestId('favorites-empty')).toBeTruthy();
    expect(mockFavoritesEmptyState).toHaveBeenLastCalledWith(
      expect.objectContaining({
        title: 'Нет избранного',
        subtitle: 'Добавьте объявления',
      })
    );
    first.unmount();

    const second = renderWithLingui(
      <WrapperFlatList
        vm={emptySavedVm}
        onToggleLike={() => undefined}
        onPressFavoriteItem={() => undefined}
        onRemoveSavedSearch={() => undefined}
        onClearSavedSearches={() => undefined}
        onPressSavedSearch={() => undefined}
        footerSpace={{ height: 10 }}
      />
    );
    expect(second.getByTestId('favorites-empty')).toBeTruthy();
    expect(mockFavoritesEmptyState).toHaveBeenLastCalledWith(
      expect.objectContaining({
        title: 'Нет сохраненных поисков',
        subtitle: 'Сохраните фильтр',
      })
    );
  });
});
