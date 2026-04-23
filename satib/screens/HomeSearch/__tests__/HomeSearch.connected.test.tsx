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
const mockWithHomeSubcategoriesSortRowIcons = jest.fn((options) => options);
const mockBuildHomeSubcategoriesSortChoiceOptions = jest.fn(() => []);
const mockResolveListingToolbarState = jest.fn();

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

jest.mock('@/components/Feature/sort', () => {
  const actual = jest.requireActual('@/components/Feature/sort');
  return {
    ...actual,
    withHomeSubcategoriesSortRowIcons: (...args: unknown[]) => mockWithHomeSubcategoriesSortRowIcons(...args),
    buildHomeSubcategoriesSortChoiceOptions: (...args: unknown[]) => mockBuildHomeSubcategoriesSortChoiceOptions(...args),
  };
});

jest.mock('@/screens/_shared/listingToolbar/listingToolbarState', () => ({
  resolveListingToolbarState: (...args: unknown[]) => mockResolveListingToolbarState(...args),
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
    mockResolveListingToolbarState.mockImplementation(() => ({
      sortActive: false,
      filtersActive: false,
      filtersBadgeVisible: false,
    }));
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
    expect(getByTestId('home-search-results-loading')).toBeTruthy();
  });

  it('does not show empty-results during debounce window before request starts', () => {
    const homeNav = makeHomeNavigation();
    const { getByTestId, queryByTestId } = renderWithProviders(
      <HomeSearchEntryScreen navigation={homeNav as never} route={{ key: 'HomeSearch', name: 'HomeSearch' } as never} />
    );

    fireEvent.changeText(getByTestId('home-search-input'), 'ноутбук');
    fireEvent(getByTestId('home-search-input'), 'submitEditing', { nativeEvent: { text: 'ноутбук' } });

    expect(queryByTestId('home-search-results-empty')).toBeNull();
    expect(getByTestId('home-search-results-loading')).toBeTruthy();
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
      initialCategoryId: undefined,
      initialCategoryLabel: 'Category',
    });
  });

  it('shows map CTA and opens RealtyMap for real-estate context', () => {
    const parentRealEstateUuid = '0dfa88ed-816e-4b12-a376-fd1efbbd8222';
    const leafCategoryUuid = 'f1a75f6b-2f4c-4326-9d01-7cf4ef230f2f';
    const homeNav = makeHomeNavigation();
    const { getByTestId } = renderWithProviders(
      <HomeSearchEntryScreen
        navigation={homeNav as never}
        route={
          {
            key: 'HomeSearch',
            name: 'HomeSearch',
            params: {
              initialCategoryId: parentRealEstateUuid,
              searchCategoryId: leafCategoryUuid,
              initialCategoryLabel: 'Недвижимость',
              searchRegion: 'Ташкент, Мирзо-Улугбек',
            },
          } as never
        }
      />
    );

    fireEvent.press(getByTestId('home-search-show-on-map-button'));

    expect(mockAppNavigate).toHaveBeenCalledWith('RealtyMap', {
      categoryId: parentRealEstateUuid,
    });
  });

  it('hides map CTA for non-real-estate categories', () => {
    const homeNav = makeHomeNavigation();
    const { queryByTestId } = renderWithProviders(
      <HomeSearchEntryScreen
        navigation={homeNav as never}
        route={
          {
            key: 'HomeSearch',
            name: 'HomeSearch',
            params: {
              searchCategoryId: 'transport',
              initialCategoryLabel: 'Транспорт',
            },
          } as never
        }
      />
    );

    expect(queryByTestId('home-search-show-on-map-button')).toBeNull();
  });

  it('keeps filters indicator state tied to filters only when search query is present', () => {
    const homeNav = makeHomeNavigation();
    const { queryByTestId } = renderWithProviders(
      <HomeSearchEntryScreen
        navigation={homeNav as never}
        route={
          {
            key: 'HomeSearch',
            name: 'HomeSearch',
            params: {
              searchQuery: 'iphone',
            },
          } as never
        }
      />
    );

    expect(queryByTestId('home-search-filter-summary-container')).toBeNull();
  });

  it('does not activate filters-based state for summary-only fallback labels', () => {
    const homeNav = makeHomeNavigation();
    renderWithProviders(
      <HomeSearchEntryScreen
        navigation={homeNav as never}
        route={
          {
            key: 'HomeSearch',
            name: 'HomeSearch',
            params: {
              searchFiltersSummary: 'Fallback · Dynamic label',
            },
          } as never
        }
      />
    );

    expect(mockResolveListingToolbarState).toHaveBeenCalledWith(
      expect.objectContaining({
        appliedFiltersCount: 0,
      })
    );
  });

  it('shows filters badge when structured filters count is greater than zero', () => {
    mockResolveListingToolbarState.mockImplementation(() => ({
      sortActive: false,
      filtersActive: true,
      filtersBadgeVisible: true,
    }));
    const homeNav = makeHomeNavigation();
    const { getByTestId } = renderWithProviders(
      <HomeSearchEntryScreen
        navigation={homeNav as never}
        route={
          {
            key: 'HomeSearch',
            name: 'HomeSearch',
            params: {
              searchCategoryId: 'electronics',
            },
          } as never
        }
      />
    );

    expect(getByTestId('home-search-filters-badge')).toBeTruthy();
    expect(mockResolveListingToolbarState).toHaveBeenCalledWith(
      expect.objectContaining({
        appliedFiltersCount: 1,
      })
    );
  });

  it('hides filters badge when only search or sort is active', () => {
    mockResolveListingToolbarState.mockImplementation(() => ({
      sortActive: true,
      filtersActive: false,
      filtersBadgeVisible: false,
    }));
    const homeNav = makeHomeNavigation();
    const { queryByTestId } = renderWithProviders(
      <HomeSearchEntryScreen
        navigation={homeNav as never}
        route={
          {
            key: 'HomeSearch',
            name: 'HomeSearch',
            params: {
              searchQuery: 'iphone',
            },
          } as never
        }
      />
    );

    expect(queryByTestId('home-search-filters-badge')).toBeNull();
    expect(mockResolveListingToolbarState).toHaveBeenCalledWith(
      expect.objectContaining({
        appliedFiltersCount: 0,
      })
    );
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

  it('clears initial category params when category tag is removed', () => {
    const homeNav = makeHomeNavigation();
    const { getByTestId } = renderWithProviders(
      <HomeSearchEntryScreen
        navigation={homeNav as never}
        route={
          {
            key: 'HomeSearch',
            name: 'HomeSearch',
            params: {
              searchCategoryId: 'electronics',
              initialCategoryId: 'electronics',
              initialCategoryLabel: 'Электроника',
              searchFiltersSummary: 'Электроника',
            },
          } as never
        }
      />
    );

    fireEvent.press(getByTestId('home-search-filter-summary-remove-category'));

    expect(homeNav.setParams).toHaveBeenCalledWith({});
  });

  it('deduplicates visually equal filter tags', () => {
    const homeNav = makeHomeNavigation();
    const { getAllByText } = renderWithProviders(
      <HomeSearchEntryScreen
        navigation={homeNav as never}
        route={
          {
            key: 'HomeSearch',
            name: 'HomeSearch',
            params: {
              searchCategoryId: 'category-uuid',
              searchFiltersSummary: 'Area Kitchen: 55',
              searchDynamicAttributes: { areaKitchen: 55 },
            },
          } as never
        }
      />
    );

    expect(getAllByText('Area Kitchen: 55')).toHaveLength(1);
  });

  it('removes non-grouped dynamic tag and updates searchDynamicAttributes', () => {
    const homeNav = makeHomeNavigation();
    const summary = 'Электроника · Color: Black · Memory: 128';
    const { getByTestId } = renderWithProviders(
      <HomeSearchEntryScreen
        navigation={homeNav as never}
        route={
          {
            key: 'HomeSearch',
            name: 'HomeSearch',
            params: {
              searchCategoryId: 'electronics',
              searchDynamicAttributes: { color: 'Black', memory: '128' },
              searchFiltersSummary: summary,
            },
          } as never
        }
      />
    );

    fireEvent.press(getByTestId('home-search-filter-summary-remove-dynamic-color'));

    expect(homeNav.setParams).toHaveBeenCalledWith({
      searchCategoryId: 'electronics',
      searchDynamicAttributes: { memory: '128' },
      searchFiltersSummary: 'Электроника · Memory: 128',
    });
  });

  it('removes dynamic tag by summary label fallback when key mapping is mismatched', () => {
    const homeNav = makeHomeNavigation();
    const { getByTestId } = renderWithProviders(
      <HomeSearchEntryScreen
        navigation={homeNav as never}
        route={
          {
            key: 'HomeSearch',
            name: 'HomeSearch',
            params: {
              searchCategoryId: 'services',
              searchDynamicAttributes: { listingType: 'offer' },
              // Intentionally label that does not depend on dynamic key naming.
              searchFiltersSummary: 'Услуги · Listing Type: offer',
            },
          } as never
        }
      />
    );

    fireEvent.press(getByTestId('home-search-filter-summary-remove-dynamic-listingType'));

    expect(homeNav.setParams).toHaveBeenCalledWith({
      searchCategoryId: 'services',
      searchFiltersSummary: 'Услуги',
    });
  });

  it('removes the exact dynamic key even when summary label order is malformed', () => {
    const homeNav = makeHomeNavigation();
    const { getByTestId } = renderWithProviders(
      <HomeSearchEntryScreen
        navigation={homeNav as never}
        route={
          {
            key: 'HomeSearch',
            name: 'HomeSearch',
            params: {
              searchCategoryId: 'transport',
              searchDynamicAttributes: { brand: 'chevrolet', isNew: true },
              // Intentionally swapped labels to emulate server/client order mismatch.
              searchFiltersSummary: 'Транспорт · Is New: true · Brand: chevrolet',
            },
          } as never
        }
      />
    );

    fireEvent.press(getByTestId('home-search-filter-summary-remove-dynamic-brand'));

    expect(homeNav.setParams).toHaveBeenCalledWith({
      searchCategoryId: 'transport',
      searchDynamicAttributes: { isNew: true },
      searchFiltersSummary: 'Транспорт · Is New: Yes',
    });
  });

  it('clears dependent filters when category chip is removed', () => {
    const homeNav = makeHomeNavigation();
    const { getByTestId } = renderWithProviders(
      <HomeSearchEntryScreen
        navigation={homeNav as never}
        route={
          {
            key: 'HomeSearch',
            name: 'HomeSearch',
            params: {
              searchCategoryId: 'transport',
              initialCategoryId: 'transport',
              initialCategoryLabel: 'Транспорт',
              searchRegion: 'kazakhstan, astana',
              searchDynamicAttributes: { brand: 'chevrolet', isNew: true },
              searchFiltersSummary: 'Транспорт · Казахстан, Астана · Brand: chevrolet · Is New: true',
            },
          } as never
        }
      />
    );

    fireEvent.press(getByTestId('home-search-filter-summary-remove-category'));

    expect(homeNav.setParams).toHaveBeenCalledWith({});
  });

  it('removes grouped brand/model tags and clears summary when last tags are removed', () => {
    const homeNav = makeHomeNavigation();
    const view = renderWithProviders(
      <HomeSearchEntryScreen
        navigation={homeNav as never}
        route={
          {
            key: 'HomeSearch',
            name: 'HomeSearch',
            params: {
              searchDynamicAttributes: { brand: 'Samsung', model: 'A54' },
              searchFiltersSummary: 'Brand: Samsung · Model: A54',
            },
          } as never
        }
      />
    );

    fireEvent.press(view.getByTestId('home-search-filter-summary-remove-dynamic-brand'));
    fireEvent.press(view.getByTestId('home-search-filter-summary-remove-dynamic-model'));

    expect(homeNav.setParams).toHaveBeenCalledWith({});

    view.rerender(
      <LinguiProvider>
        <AppRestyleProvider forcedScheme='light'>
          <HomeSearchEntryScreen
            navigation={homeNav as never}
            route={
              {
                key: 'HomeSearch',
                name: 'HomeSearch',
                params: {},
              } as never
            }
          />
        </AppRestyleProvider>
      </LinguiProvider>
    );

    expect(view.queryByTestId('home-search-filter-summary-container')).toBeNull();
  });

  it('builds known tags from structured params, not from malformed summary order', () => {
    const homeNav = makeHomeNavigation();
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
              searchDynamicAttributes: { color: 'Black' },
              searchFiltersSummary: 'WRONG CATEGORY · WRONG REGION · WRONG PRICE · WRONG DYNAMIC',
            },
          } as never
        }
      />
    );

    fireEvent.press(getByTestId('home-search-filter-summary-remove-price'));

    expect(homeNav.setParams).toHaveBeenCalledWith({
      searchCategoryId: 'electronics',
      searchRegion: 'tashkent',
      searchDynamicAttributes: { color: 'Black' },
      searchFiltersSummary: 'WRONG CATEGORY · WRONG REGION · Color: Black',
    });
  });

  it('updates price summary tag when price range params change', () => {
    const homeNav = makeHomeNavigation();
    const view = renderWithProviders(
      <HomeSearchEntryScreen
        navigation={homeNav as never}
        route={
          {
            key: 'HomeSearch',
            name: 'HomeSearch',
            params: {
              searchCategoryId: 'electronics',
              searchMinPrice: 100,
              searchMaxPrice: 500,
            },
          } as never
        }
      />
    );

    expect(view.getByTestId('home-search-filter-summary-container')).toBeTruthy();
    expect(view.getByText('100 — 500')).toBeTruthy();

    view.rerender(
      <LinguiProvider>
        <AppRestyleProvider forcedScheme='light'>
          <HomeSearchEntryScreen
            navigation={homeNav as never}
            route={
              {
                key: 'HomeSearch',
                name: 'HomeSearch',
                params: {
                  searchCategoryId: 'electronics',
                  searchMinPrice: 200,
                  searchMaxPrice: 800,
                },
              } as never
            }
          />
        </AppRestyleProvider>
      </LinguiProvider>
    );

    expect(view.queryByText('100 — 500')).toBeNull();
    expect(view.getByText('200 — 800')).toBeTruthy();
  });

  it('rebuilds sort modal options icon tint when theme changes', () => {
    const homeNav = makeHomeNavigation();
    const route = { key: 'HomeSearch', name: 'HomeSearch' } as never;
    const { rerender } = render(
      <LinguiProvider>
        <AppRestyleProvider forcedScheme='light'>
          <HomeSearchEntryScreen navigation={homeNav as never} route={route} />
        </AppRestyleProvider>
      </LinguiProvider>
    );

    rerender(
      <LinguiProvider>
        <AppRestyleProvider forcedScheme='dark'>
          <HomeSearchEntryScreen navigation={homeNav as never} route={route} />
        </AppRestyleProvider>
      </LinguiProvider>
    );

    expect(mockWithHomeSubcategoriesSortRowIcons).toHaveBeenCalled();
    const tints = mockWithHomeSubcategoriesSortRowIcons.mock.calls.map((call) => call[1]?.tint);
    const uniqueTints = Array.from(new Set(tints.filter(Boolean)));
    expect(uniqueTints.length).toBeGreaterThan(1);
  });
});
