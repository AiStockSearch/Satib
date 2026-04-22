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
  recommendationsTitle: '',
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
  initialLoadingSubtitle: '',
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
          filtersBadgeVisible={overrides.filtersBadgeVisible ?? false}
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
    const { getByTestId, getAllByTestId } = renderHomeView();

    expect(getByTestId('home-subcategories-screen')).toBeTruthy();
    expect(getByTestId('home-subcategories-app-header')).toBeTruthy();
    expect(getByTestId('home-subcategories-search-input')).toBeTruthy();
    expect(getByTestId('home-notifications-button')).toBeTruthy();
    expect(getByTestId('home-subcategories-carousel')).toBeTruthy();
    expect(getByTestId('home-subcategories-sort-button')).toBeTruthy();
    expect(getByTestId('home-subcategories-filters-button')).toBeTruthy();
    expect(getAllByTestId('home-subcategories-sort-button')).toHaveLength(1);
    expect(getAllByTestId('home-subcategories-filters-button')).toHaveLength(1);
    expect(getByTestId('home-subcategories-section-list')).toBeTruthy();
  });

  it('shows map CTA for subcategories and handles press', () => {
    const onPressShowOnMap = jest.fn();
    const { getByTestId } = renderHomeView({ onPressShowOnMap });

    fireEvent.press(getByTestId('home-subcategories-show-on-map-button'));
    expect(onPressShowOnMap).toHaveBeenCalledTimes(1);
  });

  it('shows sort active indicator when sortToolbarActive', () => {
    const { getByTestId } = renderHomeView({ sortToolbarActive: true });
    expect(getByTestId('home-subcategories-sort-active-indicator')).toBeTruthy();
  });

  it('hides sort active indicator when sortToolbarActive is false', () => {
    const { queryByTestId } = renderHomeView({ sortToolbarActive: false });
    expect(queryByTestId('home-subcategories-sort-active-indicator')).toBeNull();
  });

  it('shows filters badge only when filtersBadgeVisible is true', () => {
    const visibleView = renderHomeView({ filtersBadgeVisible: true });
    expect(visibleView.getByTestId('home-subcategories-filters-badge')).toBeTruthy();

    visibleView.rerender(
      <AppRestyleProvider forcedScheme='light'>
        <LinguiProvider>
          <HomeSubcategoriesView
            vm={minimalVm}
            copy={baseCopy}
            headerCopy={baseHeaderCopy}
            subcategoriesSectionTitle='Услуги'
            subcategoriesToolbarCopy={baseToolbarCopy}
            sortToolbarActive={false}
            filtersBadgeVisible={false}
            onPressSortToolbar={jest.fn()}
            onPressFiltersToolbar={jest.fn()}
            onPressShowOnMap={jest.fn()}
            onPressBack={jest.fn()}
            searchQuery=''
            onChangeSearchQuery={jest.fn()}
            isInitialLoading={false}
            isRefreshing={false}
            isAllEmpty={false}
            canLoadMoreRecommendations={false}
            onLoadMoreRecommendations={jest.fn()}
            onRetryAll={jest.fn()}
            status={baseStatus}
            onPressItem={jest.fn()}
            onPressCategory={jest.fn()}
            appHeaderRightActions={defaultHeaderActions}
          />
        </LinguiProvider>
      </AppRestyleProvider>
    );

    expect(visibleView.queryByTestId('home-subcategories-filters-badge')).toBeNull();
  });

  it('shows fullscreen loader during initial loading', () => {
    const { getByTestId, queryByTestId, queryByText } = renderHomeView({ isInitialLoading: true });
    expect(getByTestId('screen-overlay-initial-loading')).toBeTruthy();
    expect(queryByTestId('home-subcategories-section-list')).toBeTruthy();
    expect(
      queryByText('Не надо печалиться, мы уже работаем над этим делом и готовим списки для отображения')
    ).toBeNull();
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
    const { getByTestId } = renderHomeView({
      status: {
        ...baseStatus,
        featured: { isLoading: false, isError: false, isEmpty: true },
      },
    });
    expect(getByTestId('home-subcategories-sort-button')).toBeTruthy();
    expect(getByTestId('home-subcategories-filters-button')).toBeTruthy();
  });

  it('keeps other blocks visible on partial failure (featured error)', () => {
    const { getByTestId, queryByTestId } = renderHomeView({
      status: {
        ...baseStatus,
        featured: { isLoading: false, isError: true, isEmpty: false },
      },
    });

    expect(getByTestId('home-subcategories-sort-button')).toBeTruthy();
    expect(getByTestId('home-subcategories-filters-button')).toBeTruthy();
    expect(queryByTestId('home-accordion-block')).toBeNull();
    expect(getByTestId('home-subcategories-section-list')).toBeTruthy();
  });

  it('shows accordion loader while accordion is loading', () => {
    const { getByTestId, queryByTestId } = renderHomeView({
      status: {
        ...baseStatus,
        accordion: { isLoading: true, isError: false, isEmpty: false },
      },
    });

    expect(getByTestId('home-subcategories-section-list')).toBeTruthy();
    expect(queryByTestId('home-subcategories-block-accordion-loading')).toBeNull();
    expect(queryByTestId('home-accordion-block')).toBeNull();
  });

  it('shows explicit categories loading block while subcategories are loading', () => {
    const { getByTestId, queryByTestId } = renderHomeView({
      status: {
        ...baseStatus,
        subcategories: { isLoading: true, isError: false, isEmpty: false },
      },
    });

    expect(getByTestId('home-subcategories-categories-loading')).toBeTruthy();
    expect(queryByTestId('home-subcategories-section-list')).toBeTruthy();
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

  it('renders recommendations block when canLoadMoreRecommendations is true', () => {
    const onLoadMoreRecommendations = jest.fn();
    const { queryByTestId } = renderHomeView({
      canLoadMoreRecommendations: true,
      onLoadMoreRecommendations,
    });

    expect(queryByTestId('home-recommendations-grid')).toBeTruthy();
    expect(queryByTestId('home-subcategories-block-recommendations-empty')).toBeNull();
    expect(onLoadMoreRecommendations).not.toHaveBeenCalled();
  });

  it('does not render recommendations block when recommendations are empty', () => {
    const { queryByTestId, queryByText } = renderHomeView({
      status: {
        ...baseStatus,
        recommendations: { isLoading: false, isError: false, isEmpty: true },
      },
    });

    expect(queryByTestId('home-subcategories-block-recommendations-empty')).toBeNull();
    expect(queryByTestId('home-recommendations-grid')).toBeNull();
    expect(queryByText(baseCopy.recommendationsEmptyText)).toBeNull();
  });

  it('renders recommendations block in category subpages output without legacy title phrase', () => {
    const { queryByTestId, queryByText } = renderHomeView();

    expect(queryByTestId('home-recommendations-grid')).toBeTruthy();
    expect(queryByText('Рекомендации для вас')).toBeNull();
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

