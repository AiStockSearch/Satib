import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

jest.mock('react-native-reanimated', () => {
  const { View } = require('react-native');
  return {
    __esModule: true,
    default: { View },
    useSharedValue: (initial: number) => ({ value: initial }),
    interpolate: (_value: number, _inputRange: number[], outputRange: number[]) =>
      outputRange[Math.min(2, outputRange.length - 1)] ?? 0,
    Extrapolation: { CLAMP: 'clamp' },
    FadeInDown: { duration: () => ({}) },
    FadeOutUp: { duration: () => ({}) },
    FadeIn: { duration: () => ({}) },
    FadeOut: { duration: () => ({}) },
  };
});

jest.mock('@/wrapper/AppHeader/parts/AppHeaderShell', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    AppHeaderShell: ({ children, testID, style }: { children: React.ReactNode; testID?: string; style?: unknown }) =>
      React.createElement(View, { testID, style }, children),
  };
});

jest.mock('react-native-reanimated-carousel', () => {
  const React = require('react');
  const { View } = require('react-native');

  function MockCarousel({
    data,
    renderItem,
  }: {
    data: Array<{ id: string }>;
    renderItem: (args: { item: (typeof data)[number]; index: number }) => React.ReactNode;
  }) {
    return (
      <View testID='home-accordion-carousel-mock'>
        {data.map((item, index) => (
          <View key={item.id}>{renderItem({ item, index })}</View>
        ))}
      </View>
    );
  }

  return { __esModule: true, default: MockCarousel };
});

import { StyleSheet } from 'react-native';

import { getFloatingBottomTabClearance } from '@/components/AppBottomTabs/metrics';
import { LinguiProvider } from '@/i18n/LinguiProvider';
import { AppRestyleProvider } from '@/theme';
import type { AppHeaderAction } from '@/wrapper/AppHeader/AppHeader.types';

import { HomeSubcategoriesView } from '../HomeSubcategories.screen';
import type { HomeBlocksStatusMap, HomeViewModel, HomeViewProps } from '../HomeSubcategories.types';

jest.mock('expo-symbols', () => {
  const React = require('react');
  const { View } = require('react-native');
  return { SymbolView: () => React.createElement(View) };
});

jest.mock('@react-navigation/native', () => {
  const actual = jest.requireActual('@react-navigation/native');
  return {
    ...actual,
    useNavigation: () => ({ goBack: jest.fn(), navigate: jest.fn(), canGoBack: () => false }),
  };
});

jest.mock('react-native-safe-area-context', () => ({
  ...jest.requireActual('react-native-safe-area-context'),
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));

const HOME_SUBCAT_BLOCKS_SECTION_LIST_PROPS_KEY = '__HOME_SUBCAT_TEST_BLOCKS_SECTION_LIST_PROPS__' as const;

jest.mock('@/components/Organisms/BlocksSectionList', () => {
  const React = require('react');
  const Actual = jest.requireActual('@/components/Organisms/BlocksSectionList');
  function BlocksSectionListWithCapture(props: Record<string, unknown>) {
    if (props.testID === 'home-subcategories-section-list') {
      (globalThis as Record<string, unknown>)[HOME_SUBCAT_BLOCKS_SECTION_LIST_PROPS_KEY] = props;
    }
    return React.createElement(Actual.BlocksSectionList, props);
  }
  return {
    ...Actual,
    BlocksSectionList: BlocksSectionListWithCapture,
  };
});

const minimalVm: HomeViewModel = {
  title: 'Главная',
  subtitle: 'Подзаголовок',
  categories: [{ id: 'c1', label: 'Кат 1', offer: { id: 'o1', title: 'О1', subtitle: 'описание', priceText: '' } }],
  accordionTitle: 'Аккордеон',
  accordionItems: [{ id: 'a1', title: 'Карта 1', subtitle: 'текст', priceText: '' }],
  featuredTitle: 'Избранное',
  featuredItems: [{ id: 'f1', title: 'Ф1', subtitle: 'ф', priceText: '' }],
  recommendationsTitle: 'Рекомендации',
  recommendationsItems: [{ id: 'r1', title: 'Р1', subtitle: 'р', priceText: '' }],
};

const defaultHeaderActions: AppHeaderAction[] = [
  {
    key: 'notifications',
    testID: 'home-notifications-button',
    accessibilityLabel: 'Уведомления',
    icon: { ios: 'bell', android: 'notifications', web: 'notifications' } as const,
    onPress: jest.fn(),
    badge: 'dot',
  },
];

const baseStatus: HomeBlocksStatusMap = {
  subcategories: { isLoading: false, isError: false, isEmpty: false },
  accordion: { isLoading: false, isError: false, isEmpty: false },
  featured: { isLoading: false, isError: false, isEmpty: false },
  recommendations: { isLoading: false, isError: false, isEmpty: false },
};

const baseCopy: HomeViewProps['copy'] = {
  initialLoadingTitle: 'Загрузка...',
  initialLoadingSubtitle: 'Не надо печалиться, мы уже работаем над этим делом и готовим списки для отображения',
  emptyTitle: 'Пусто',
  emptySubtitle: 'Пока ничего нет',
  emptyActionTestID: 'home-empty-retry-button',
  recommendationsEmptyText: 'Пока нет объявлений в этой категории',
  recommendationsEmptyDescription: 'Попробуйте изменить фильтры или вернитесь позже.',
};

const baseHeaderCopy: HomeViewProps['headerCopy'] = {
  searchTitle: 'Поиск',
  searchPlaceholder: 'Поиск...',
};

const baseToolbarCopy: HomeViewProps['subcategoriesToolbarCopy'] = {
  sort: 'Сортировать',
  filters: 'Фильтры',
};

function renderHomeView(
  overrides: Partial<Omit<HomeViewProps, 'vm' | 'onPressItem' | 'onPressCategory' | 'appHeaderRightActions'>> = {},
  onPressItem = jest.fn(),
  onPressCategory = jest.fn()
) {
  return render(
    <AppRestyleProvider forcedScheme='light'>
      <LinguiProvider>
        <HomeSubcategoriesView
          vm={minimalVm}
          copy={overrides.copy ?? baseCopy}
          headerCopy={overrides.headerCopy ?? baseHeaderCopy}
          subcategoriesSectionTitle={overrides.subcategoriesSectionTitle ?? 'Услуги'}
          subcategoriesToolbarCopy={overrides.subcategoriesToolbarCopy ?? baseToolbarCopy}
          sortToolbarActive={overrides.sortToolbarActive ?? false}
          onPressSortToolbar={overrides.onPressSortToolbar ?? jest.fn()}
          onPressFiltersToolbar={overrides.onPressFiltersToolbar ?? jest.fn()}
          onPressShowOnMap={overrides.onPressShowOnMap ?? jest.fn()}
          onPressBack={overrides.onPressBack ?? jest.fn()}
          searchQuery={overrides.searchQuery ?? ''}
          onChangeSearchQuery={overrides.onChangeSearchQuery ?? jest.fn()}
          isInitialLoading={overrides.isInitialLoading ?? false}
          isRefreshing={overrides.isRefreshing ?? false}
          isAllEmpty={overrides.isAllEmpty ?? false}
          canLoadMoreRecommendations={overrides.canLoadMoreRecommendations ?? false}
          onLoadMoreRecommendations={overrides.onLoadMoreRecommendations ?? jest.fn()}
          onRetryAll={overrides.onRetryAll ?? jest.fn()}
          status={overrides.status ?? baseStatus}
          onPressItem={onPressItem}
          onPressCategory={onPressCategory}
          appHeaderRightActions={defaultHeaderActions}
        />
      </LinguiProvider>
    </AppRestyleProvider>
  );
}

describe('HomeSubcategoriesView (HomeSubcategories.screen)', () => {
  it('renders shell and main home blocks', () => {
    const { getByTestId } = renderHomeView();

    expect(getByTestId('home-subcategories-screen')).toBeTruthy();
    expect(getByTestId('home-subcategories-app-header')).toBeTruthy();
    expect(getByTestId('home-subcategories-search-input')).toBeTruthy();
    expect(getByTestId('home-notifications-button')).toBeTruthy();
    expect(getByTestId('home-subcategories-carousel')).toBeTruthy();
    expect(getByTestId('home-accordion-block')).toBeTruthy();
    expect(getByTestId('home-subcategories-sort-button')).toBeTruthy();
    expect(getByTestId('home-subcategories-filters-button')).toBeTruthy();
    expect(getByTestId('home-subcategories-section-list')).toBeTruthy();
  });

  it('shows sort active indicator when sortToolbarActive', () => {
    const { getByTestId } = renderHomeView({ sortToolbarActive: true });
    expect(getByTestId('home-subcategories-sort-active-indicator')).toBeTruthy();
  });

  it('hides sort active indicator when sortToolbarActive is false', () => {
    const { queryByTestId } = renderHomeView({ sortToolbarActive: false });
    expect(queryByTestId('home-subcategories-sort-active-indicator')).toBeNull();
  });

  it('shows fullscreen loader during initial loading', () => {
    const { getByTestId, queryByTestId } = renderHomeView({ isInitialLoading: true });
    expect(getByTestId('screen-overlay-initial-loading')).toBeTruthy();
    expect(queryByTestId('home-subcategories-section-list')).toBeTruthy();
  });

  it('shows global empty state when all blocks are empty', () => {
    const { getByTestId, queryByTestId } = renderHomeView({ isAllEmpty: true });
    expect(getByTestId('screen-overlay-empty')).toBeTruthy();
    expect(queryByTestId('home-subcategories-section-list')).toBeTruthy();
  });

  it('shows initial loader when both isInitialLoading and isAllEmpty could be true (defensive)', () => {
    const { getByTestId, queryByTestId } = renderHomeView({
      isInitialLoading: true,
      isAllEmpty: true,
    });
    expect(getByTestId('screen-overlay-initial-loading')).toBeTruthy();
    expect(queryByTestId('screen-overlay-empty')).toBeNull();
  });

  it('calls onRetryAll when user taps global empty retry button', () => {
    const onRetryAll = jest.fn();
    const { getByTestId } = renderHomeView({ isAllEmpty: true, onRetryAll });

    fireEvent.press(getByTestId('home-empty-retry-button'));
    expect(onRetryAll).toHaveBeenCalledTimes(1);
  });

  it('shows refresh overlay while incremental fetching', () => {
    const { getByTestId } = renderHomeView({ isRefreshing: true });
    expect(getByTestId('home-refresh-overlay')).toBeTruthy();
  });

  it('hides featured block when featured is empty', () => {
    const { queryByTestId } = renderHomeView({
      status: {
        ...baseStatus,
        featured: { isLoading: false, isError: false, isEmpty: true },
      },
    });
    expect(queryByTestId('home-subcategories-sort-button')).toBeNull();
    expect(queryByTestId('home-subcategories-filters-button')).toBeNull();
  });

  it('keeps other blocks visible on partial failure (featured error)', () => {
    const { getByTestId, queryByTestId } = renderHomeView({
      status: {
        ...baseStatus,
        featured: { isLoading: false, isError: true, isEmpty: false },
      },
    });

    // featured should be hidden by shell policy
    expect(queryByTestId('home-subcategories-sort-button')).toBeNull();
    expect(queryByTestId('home-subcategories-filters-button')).toBeNull();
    // other blocks should remain
    expect(getByTestId('home-accordion-block')).toBeTruthy();
    expect(getByTestId('home-subcategories-section-list')).toBeTruthy();
  });

  it('shows accordion loader while accordion is loading', () => {
    const { getByTestId, queryByTestId } = renderHomeView({
      status: {
        ...baseStatus,
        accordion: { isLoading: true, isError: false, isEmpty: false },
      },
    });

    expect(getByTestId('home-subcategories-block-accordion-loading')).toBeTruthy();
    expect(queryByTestId('home-accordion-block')).toBeNull();
  });

  it('hides accordion block when accordion is empty', () => {
    const { queryByTestId } = renderHomeView({
      status: {
        ...baseStatus,
        accordion: { isLoading: false, isError: false, isEmpty: true },
      },
    });

    expect(queryByTestId('home-accordion-block')).toBeNull();
  });

  it('hides accordion block when accordion has error', () => {
    const { queryByTestId } = renderHomeView({
      status: {
        ...baseStatus,
        accordion: { isLoading: false, isError: true, isEmpty: false },
      },
    });

    expect(queryByTestId('home-accordion-block')).toBeNull();
  });

  it('renders and handles recommendations load more action', () => {
    const onLoadMoreRecommendations = jest.fn();
    const { getByTestId } = renderHomeView({
      canLoadMoreRecommendations: true,
      onLoadMoreRecommendations,
    });
    const button = getByTestId('home-recommendations-load-more');
    fireEvent.press(button);
    expect(onLoadMoreRecommendations).toHaveBeenCalledTimes(1);
  });

  it('renders recommendations empty-state (does not silently hide) when recommendations are empty', () => {
    const { getByTestId, getByText } = renderHomeView({
      status: {
        ...baseStatus,
        recommendations: { isLoading: false, isError: false, isEmpty: true },
      },
    });

    expect(getByTestId('home-subcategories-block-recommendations-empty')).toBeTruthy();
    expect(getByText(baseCopy.recommendationsEmptyText)).toBeTruthy();
  });

  it('applies bottom padding at least floating tab clearance to section list', () => {
    delete (globalThis as Record<string, unknown>)[HOME_SUBCAT_BLOCKS_SECTION_LIST_PROPS_KEY];

    renderHomeView();

    const props = (globalThis as Record<string, unknown>)[HOME_SUBCAT_BLOCKS_SECTION_LIST_PROPS_KEY] as {
      contentContainerStyle?: unknown;
    };
    expect(props).toBeTruthy();
    const flat = StyleSheet.flatten(props.contentContainerStyle);
    expect(flat.paddingBottom).toBeGreaterThanOrEqual(getFloatingBottomTabClearance(0));
  });
});

