import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { FlatList, SectionList } from 'react-native';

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

import { LinguiProvider } from '@/i18n/LinguiProvider';
import type { AppHeaderAction } from '@/wrapper/AppHeader/AppHeader.types';

import { HOME_FEATURED_MARKETING_PLACEHOLDER_ID } from '@/screens/Home/constants/homeFeaturedMarketingPlaceholder';

import { HomeView } from '../Home.screen';
import type { HomeViewModel } from '../Home.types';
import type { HomeBlocksStatusMap, HomeViewProps } from '../Home.view-props.types';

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
};

const baseHeaderCopy: HomeViewProps['headerCopy'] = {
  searchTitle: 'Поиск',
  searchPlaceholder: 'Поиск...',
};

const baseFeaturedMarketingPlaceholder: HomeViewProps['featuredMarketingPlaceholder'] = {
  id: HOME_FEATURED_MARKETING_PLACEHOLDER_ID,
  listRowKey: 'home-featured-marketing-placeholder',
  title: 'Промо',
  subtitle: '',
  priceText: '',
  badge: 'Для бизнеса',
};

function renderHomeView(
  overrides: Partial<Omit<HomeViewProps, 'onPressItem' | 'onPressCategory' | 'appHeaderRightActions'>> = {},
  onPressItem = jest.fn(),
  onPressCategory = jest.fn()
) {
  return render(
    <LinguiProvider>
      <HomeView
        vm={overrides.vm ?? minimalVm}
        copy={overrides.copy ?? baseCopy}
        headerCopy={overrides.headerCopy ?? baseHeaderCopy}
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
        featuredMarketingPlaceholder={
          overrides.featuredMarketingPlaceholder ?? baseFeaturedMarketingPlaceholder
        }
      />
    </LinguiProvider>
  );
}

describe('HomeView (Home.screen)', () => {
  it('renders shell and main home blocks', () => {
    const { getByTestId } = renderHomeView();

    expect(getByTestId('home-screen')).toBeTruthy();
    expect(getByTestId('home-app-header')).toBeTruthy();
    expect(getByTestId('home-search-input')).toBeTruthy();
    expect(getByTestId('home-notifications-button')).toBeTruthy();
    expect(getByTestId('home-subcategories-carousel')).toBeTruthy();
    expect(getByTestId('home-accordion-block')).toBeTruthy();
    expect(getByTestId('home-featured-horizontal')).toBeTruthy();
    expect(getByTestId('home-main-section-list')).toBeTruthy();
  });

  it('renders home blocks list in flat mode', () => {
    const { UNSAFE_getByType, UNSAFE_queryByType } = renderHomeView();

    expect(UNSAFE_getByType(FlatList)).toBeTruthy();
    expect(UNSAFE_queryByType(SectionList)).toBeNull();
  });

  it('shows fullscreen loader during initial loading', () => {
    const { getByTestId, queryByTestId } = renderHomeView({ isInitialLoading: true });
    expect(getByTestId('screen-overlay-initial-loading')).toBeTruthy();
    expect(queryByTestId('home-main-section-list')).toBeTruthy();
  });

  it('shows global empty state when all blocks are empty', () => {
    const { getByTestId, queryByTestId } = renderHomeView({ isAllEmpty: true });
    expect(getByTestId('screen-overlay-empty')).toBeTruthy();
    expect(queryByTestId('home-main-section-list')).toBeTruthy();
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
    expect(getByTestId('screen-overlay-refreshing').props.pointerEvents).toBe('none');
  });

  it('shows marketing placeholder in featured block when API list is empty', () => {
    const { getByTestId } = renderHomeView({
      vm: { ...minimalVm, featuredItems: [] },
      status: {
        ...baseStatus,
        featured: { isLoading: false, isError: false, isEmpty: true },
      },
    });
    expect(getByTestId('home-block-featured-empty')).toBeTruthy();
    expect(getByTestId('home-featured-horizontal')).toBeTruthy();
    expect(getByTestId('home-offer-card-home-featured-marketing-placeholder-cta')).toBeTruthy();
  });

  it('keeps other blocks visible on partial failure (featured error)', () => {
    const { getByTestId, queryByTestId } = renderHomeView({
      status: {
        ...baseStatus,
        featured: { isLoading: false, isError: true, isEmpty: false },
      },
    });

    // featured should be hidden by shell policy
    expect(queryByTestId('home-featured-horizontal')).toBeNull();
    // other blocks should remain
    expect(getByTestId('home-accordion-block')).toBeTruthy();
    expect(getByTestId('home-main-section-list')).toBeTruthy();
  });

  it('shows accordion loader while accordion is loading', () => {
    const { getByTestId, queryByTestId } = renderHomeView({
      status: {
        ...baseStatus,
        accordion: { isLoading: true, isError: false, isEmpty: false },
      },
    });

    expect(getByTestId('home-block-accordion-loading')).toBeTruthy();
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
});

