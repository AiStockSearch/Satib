/// <reference types="jest" />

import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { AppRestyleProvider } from '@/theme';

import { HomeSearchEntryScreen } from '../HomeSearch.connected';

const mockAppNavigate = jest.fn();
const mockAppGoBack = jest.fn();
const mockAppCanGoBack = jest.fn(() => true);
const mockUseHomeSearchAdsData = jest.fn();

jest.mock('@react-navigation/native', () => {
  const actual = jest.requireActual('@react-navigation/native');
  return {
    ...actual,
    useFocusEffect: () => undefined,
    useNavigation: () => ({
      navigate: (...args: unknown[]) => mockAppNavigate(...args),
      goBack: () => mockAppGoBack(),
      canGoBack: () => mockAppCanGoBack(),
    }),
  };
});

jest.mock('@/screens/HomeSearch/data/useHomeSearchAdsData', () => ({
  useHomeSearchAdsData: (params: unknown) => mockUseHomeSearchAdsData(params),
}));

jest.mock('@/hooks/useSatibRuntimeSettings', () => ({
  useSatibRuntimeSettings: () => ({ locale: 'ru', market: 'tj', versionTree: '0', versionById: 0 }),
}));

jest.mock('@/features/favorites', () => ({
  useHomeRecommendationsFavoriteControls: () => ({
    isPinned: () => false,
    onToggle: jest.fn(),
    addFavoriteA11yLabel: 'Добавить в избранное',
    removeFavoriteA11yLabel: 'Удалить из избранного',
    pinnedListSignature: '',
  }),
}));

jest.mock('@/components/Modal/SortingModal', () => ({
  SortingModalConnected: ({ visible }: { visible: boolean }) => {
    if (!visible) return null;
    const React = require('react');
    const { Text } = require('react-native');
    return React.createElement(Text, null, 'home-search-sort-modal-visible');
  },
}));

jest.mock('expo-symbols', () => {
  const React = require('react');
  const { View } = require('react-native');
  return { SymbolView: () => React.createElement(View) };
});

jest.mock('react-native-safe-area-context', () => ({
  ...jest.requireActual('react-native-safe-area-context'),
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));

jest.mock('@/wrapper/AppHeader/parts/AppHeaderShell', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    AppHeaderShell: ({ children, testID, style }: { children: React.ReactNode; testID?: string; style?: unknown }) =>
      React.createElement(View, { testID, style }, children),
  };
});

function renderWithProviders(ui: React.ReactElement) {
  return render(
    <LinguiProvider>
      <AppRestyleProvider forcedScheme='light'>{ui}</AppRestyleProvider>
    </LinguiProvider>
  );
}

function makeHomeNavigation() {
  return {
    navigate: jest.fn(),
    push: jest.fn(),
    setParams: jest.fn(),
    goBack: jest.fn(),
    canGoBack: jest.fn(() => true),
  };
}

describe('HomeSearch.connected', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUseHomeSearchAdsData.mockImplementation(() => ({
      data: { pages: [] },
      hasNextPage: false,
      isLoading: false,
      isFetching: false,
      isFetched: false,
      isFetchingNextPage: false,
      debouncedQuery: '',
      fetchNextPage: jest.fn(),
    }));
  });

  it('shows initial empty state before first non-empty submit', () => {
    const homeNav = makeHomeNavigation();
    const { getByTestId } = renderWithProviders(
      <HomeSearchEntryScreen navigation={homeNav as never} route={{ key: 'HomeSearch', name: 'HomeSearch' } as never} />
    );

    expect(getByTestId('home-search-initial-empty')).toBeTruthy();
  });

  it('opens sort modal when sort button pressed', () => {
    const homeNav = makeHomeNavigation();
    const { getByTestId, getByText } = renderWithProviders(
      <HomeSearchEntryScreen navigation={homeNav as never} route={{ key: 'HomeSearch', name: 'HomeSearch' } as never} />
    );

    fireEvent.press(getByTestId('home-search-sort-button'));
    expect(getByText('home-search-sort-modal-visible')).toBeTruthy();
  });

  it('hides initial empty state after submitting non-empty query', () => {
    const homeNav = makeHomeNavigation();
    const { getByTestId, queryByTestId } = renderWithProviders(
      <HomeSearchEntryScreen navigation={homeNav as never} route={{ key: 'HomeSearch', name: 'HomeSearch' } as never} />
    );

    fireEvent.changeText(getByTestId('home-search-input'), 'iphone');
    fireEvent(getByTestId('home-search-input'), 'submitEditing', { nativeEvent: { text: 'iphone' } });

    expect(queryByTestId('home-search-initial-empty')).toBeNull();
  });

  it('shows explicit empty-results state after submit when results are empty', () => {
    mockUseHomeSearchAdsData.mockImplementation(() => ({
      data: { pages: [] },
      hasNextPage: false,
      isLoading: false,
      isFetching: false,
      isFetched: true,
      isFetchingNextPage: false,
      debouncedQuery: 'ноутбук',
      fetchNextPage: jest.fn(),
    }));
    const homeNav = makeHomeNavigation();
    const { getByTestId, queryByTestId } = renderWithProviders(
      <HomeSearchEntryScreen navigation={homeNav as never} route={{ key: 'HomeSearch', name: 'HomeSearch' } as never} />
    );

    fireEvent.changeText(getByTestId('home-search-input'), 'ноутбук');
    fireEvent(getByTestId('home-search-input'), 'submitEditing', { nativeEvent: { text: 'ноутбук' } });

    expect(queryByTestId('home-search-initial-empty')).toBeNull();
    expect(getByTestId('home-search-results-empty')).toBeTruthy();
  });

  it('does not show empty-results while in-flight request is pending after submit', () => {
    mockUseHomeSearchAdsData.mockImplementation(() => ({
      data: { pages: [] },
      hasNextPage: false,
      isLoading: false,
      isFetching: true,
      isFetched: false,
      isFetchingNextPage: false,
      debouncedQuery: 'ноутбук',
      fetchNextPage: jest.fn(),
    }));
    const homeNav = makeHomeNavigation();
    const { getByTestId, queryByTestId } = renderWithProviders(
      <HomeSearchEntryScreen navigation={homeNav as never} route={{ key: 'HomeSearch', name: 'HomeSearch' } as never} />
    );

    fireEvent.changeText(getByTestId('home-search-input'), 'ноутбук');
    fireEvent(getByTestId('home-search-input'), 'submitEditing', { nativeEvent: { text: 'ноутбук' } });

    expect(queryByTestId('home-search-results-empty')).toBeNull();
  });

  it('does not show empty-results during debounce window before request starts', () => {
    const homeNav = makeHomeNavigation();
    const { getByTestId, queryByTestId } = renderWithProviders(
      <HomeSearchEntryScreen navigation={homeNav as never} route={{ key: 'HomeSearch', name: 'HomeSearch' } as never} />
    );

    fireEvent.changeText(getByTestId('home-search-input'), 'ноутбук');
    fireEvent(getByTestId('home-search-input'), 'submitEditing', { nativeEvent: { text: 'ноутбук' } });

    expect(queryByTestId('home-search-results-empty')).toBeNull();
  });

  it('navigates to CategoryFilters when filters button is pressed', () => {
    const homeNav = makeHomeNavigation();
    const { getByTestId } = renderWithProviders(
      <HomeSearchEntryScreen
        navigation={homeNav as never}
        route={
          {
            key: 'HomeSearch',
            name: 'HomeSearch',
            params: { initialCategoryId: 'cat-1', initialCategoryLabel: 'Category' },
          } as never
        }
      />
    );

    fireEvent.press(getByTestId('home-search-filters-button'));

    expect(mockAppNavigate).toHaveBeenCalledWith('CategoryFilters', {
      initialCategoryId: 'cat-1',
      initialCategoryLabel: 'Category',
    });
  });

  it('renders search filters summary passed from CategoryFilters apply flow', () => {
    const homeNav = makeHomeNavigation();
    const summary = 'Электроника · Ташкент · Brand: Samsung · Model: A54';
    const { getAllByTestId, getByText } = renderWithProviders(
      <HomeSearchEntryScreen
        navigation={homeNav as never}
        route={
          {
            key: 'HomeSearch',
            name: 'HomeSearch',
            params: {
              searchCategoryId: 'electronics',
              searchFiltersSummary: summary,
            },
          } as never
        }
      />
    );

    expect(getAllByTestId('home-search-filter-summary')).toHaveLength(4);
    expect(getByText('Электроника')).toBeTruthy();
    expect(getByText('Ташкент')).toBeTruthy();
    expect(getByText('Brand: Samsung')).toBeTruthy();
    expect(getByText('Model: A54')).toBeTruthy();
  });

  it('removes selected filter tag and updates HomeSearch params', () => {
    const homeNav = makeHomeNavigation();
    const summary = 'Электроника · Ташкент · 100 — 500';
    const { getByTestId } = renderWithProviders(
      <HomeSearchEntryScreen
        navigation={homeNav as never}
        route={
          {
            key: 'HomeSearch',
            name: 'HomeSearch',
            params: {
              searchCategoryId: 'electronics',
              searchRegion: 'tashkent',
              searchMinPrice: 100,
              searchMaxPrice: 500,
              searchFiltersSummary: summary,
            },
          } as never
        }
      />
    );

    fireEvent.press(getByTestId('home-search-filter-summary-remove-price'));

    expect(homeNav.setParams).toHaveBeenCalledWith({
      searchCategoryId: 'electronics',
      searchRegion: 'tashkent',
      searchFiltersSummary: 'Электроника · Ташкент',
    });
  });

  it('removes dynamic tag and updates searchDynamicAttributes', () => {
    const homeNav = makeHomeNavigation();
    const summary = 'Электроника · Brand: Samsung · Model: A54';
    const { getByTestId } = renderWithProviders(
      <HomeSearchEntryScreen
        navigation={homeNav as never}
        route={
          {
            key: 'HomeSearch',
            name: 'HomeSearch',
            params: {
              searchCategoryId: 'electronics',
              searchDynamicAttributes: { brand: 'Samsung', model: 'A54' },
              searchFiltersSummary: summary,
            },
          } as never
        }
      />
    );

    fireEvent.press(getByTestId('home-search-filter-summary-remove-dynamic-brand'));

    expect(homeNav.setParams).toHaveBeenCalledWith({
      searchCategoryId: 'electronics',
      searchDynamicAttributes: { model: 'A54' },
      searchFiltersSummary: 'Электроника · Model: A54',
    });
  });
});
