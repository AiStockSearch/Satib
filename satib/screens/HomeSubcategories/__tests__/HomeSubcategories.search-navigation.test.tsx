/// <reference types="jest" />
import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { HomeSubcategoriesEntryScreen } from '../HomeSubcategories.connected';

jest.mock('@lingui/react', () => ({
  useLingui: () => ({
    i18n: { _: (value: string) => value },
  }),
}));

jest.mock('@react-navigation/native', () => {
  const actual = jest.requireActual('@react-navigation/native');
  return {
    ...actual,
    useNavigation: () => ({
      navigate: jest.fn(),
    }),
    useFocusEffect: () => undefined,
  };
});

jest.mock('@/api/notification', () => ({
  useNotificationUnreadCountQuery: () => ({ data: { count: 0 } }),
}));

jest.mock('@/features/favorites', () => ({
  useHomeRecommendationsFavoriteControls: () => null,
}));

jest.mock('@/core/react/contexts/SearchContext', () => ({
  useSearch: () => ({
    searchQueries: [],
  }),
}));

jest.mock('@/components/Modal/SortingModal', () => ({
  SortingModalConnected: () => null,
}));

jest.mock('../hooks', () => ({
  useHomeCustomText: () => ({
    headerCopy: { searchTitle: 'Поиск', searchPlaceholder: 'Поиск...' },
    screenCopy: { emptyBackLabel: 'Назад' },
    subcategoriesToolbarCopy: { sort: 'Sort', filters: 'Filters' },
    vmCopy: { title: 'Главная' },
    adsCopy: {},
    favoritesChrome: {
      addFavoriteAccessibilityLabel: 'add',
      removeFavoriteAccessibilityLabel: 'remove',
    },
    sortModalOptions: [],
  }),
  useHomeBackendViewModel: () => ({
    vm: {},
    isInitialLoading: false,
    isFetching: false,
    isAllEmpty: false,
    status: {},
    canLoadMoreRecommendations: false,
    onLoadMoreRecommendations: () => undefined,
    onRetryAll: () => undefined,
  }),
  useHomeNavigationHandlers: () => ({
    onPressItem: () => undefined,
    onPressCategory: () => undefined,
    onPressNotifications: () => undefined,
  }),
  useHomeHeaderActions: () => [],
}));

jest.mock('../HomeSubcategories.screen', () => ({
  HomeSubcategoriesView: ({ onPressSearchMenu }: { onPressSearchMenu: () => void }) => {
    const React = require('react');
    const { Pressable, Text } = require('react-native');
    return (
      <Pressable testID='home-subcategories-search-menu' onPress={onPressSearchMenu}>
        <Text>Search</Text>
      </Pressable>
    );
  },
}));

describe('HomeSubcategories search navigation', () => {
  it('pressing home-subcategories-search-menu navigates to HomeSearch', () => {
    const navigation = {
      navigate: jest.fn(),
      push: jest.fn(),
      goBack: jest.fn(),
      canGoBack: () => false,
    };

    const route = { params: { categoryId: 'cat-1', title: 'Услуги' } };

    const { getByTestId } = render(
      <HomeSubcategoriesEntryScreen navigation={navigation as never} route={route as never} />
    );

    fireEvent.press(getByTestId('home-subcategories-search-menu'));

    expect(navigation.navigate).toHaveBeenCalledWith('HomeSearch', {
      initialCategoryId: 'cat-1',
      initialCategoryLabel: 'Услуги',
    });
  });
});
