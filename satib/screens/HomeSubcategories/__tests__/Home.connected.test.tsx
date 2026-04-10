/// <reference types="jest" />

import React from 'react';
import { fireEvent, render, waitFor } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { navigateToHomeSearchOrFilters } from '@/navigation/navigateToHomeSearchOrFilters';
import { navigateToMenuHome } from '@/navigation/navigateToMenuHome';

import { HomeScreen } from '../Home.connected';

const mockNavigateToHomeSearchOrFilters = navigateToHomeSearchOrFilters as jest.MockedFunction<
  typeof navigateToHomeSearchOrFilters
>;

let mockAppNavigate = jest.fn();
const mockCanGoBack = jest.fn(() => false);
const mockGoBack = jest.fn();
jest.mock('@react-navigation/native', () => {
  const actual = jest.requireActual('@react-navigation/native');
  return {
    ...actual,
    useNavigation: () => ({
      navigate: (...args: unknown[]) => mockAppNavigate(...args),
      canGoBack: () => mockCanGoBack(),
      goBack: () => mockGoBack(),
    }),
  };
});

jest.mock('@/navigation/navigateToHomeSearchOrFilters', () => ({
  navigateToHomeSearchOrFilters: jest.fn(),
}));

jest.mock('@/navigation/navigateToMenuHome', () => ({
  navigateToMenuHome: jest.fn(),
}));

jest.mock('@/core/react/contexts/SearchContext', () => ({
  useSearch: () => ({
    searchQueries: [],
    actions: {
      addSearchQuery: jest.fn(),
      removeSearchQuery: jest.fn(),
      clearSearchQueries: jest.fn(),
    },
  }),
}));

jest.mock('@/components/Modal/SortingModal', () => ({
  SortingModalConnected: () => null,
}));

jest.mock('@/components/Modal', () => ({
  PushNotificationPromptModal: () => null,
}));

jest.mock('../hooks', () => ({
  useHomeCustomText: () => ({
    headerCopy: { searchTitle: 'Поиск', searchPlaceholder: 'Поиск...' },
    screenCopy: {
      initialLoadingTitle: 'Загрузка...',
      initialLoadingSubtitle: 'Не надо печалиться, мы уже работаем над этим делом и готовим списки для отображения',
      emptyTitle: 'Добавьте объявление',
      emptySubtitle: 'Новые объявления появятся позже в этом разделе после модерации и утверждения',
    },
    subcategoriesToolbarCopy: { sort: 'Сортировать', filters: 'Фильтры' },
    vmCopy: {
      title: 'Главная',
      subtitle: 'Подзаголовок',
      accordionTitle: 'Аккордеон',
      featuredTitle: 'Избранное',
      recommendationsTitle: 'Рекомендации',
    },
    adsCopy: {
      fallbackTitle: 'Объявление',
      urgentBadge: 'Срочно',
      highlightedBadge: 'Топ',
    },
    pushPromptCopy: {
      fallbackTitle: 'FB',
      fallbackDescription: 'FD',
      loadingTitle: 'LT',
      loadingDescription: 'LD',
      primaryGoToFeed: 'Перейти в ленту',
      secondaryLabel: 'Закрыть',
    },
    pushPromptA11yCopy: {
      prevNotificationLabel: 'Предыдущее уведомление',
      nextNotificationLabel: 'Следующее уведомление',
    },
    sortModalOptions: [
      { id: 'new', label: 'Новые' },
      { id: 'old', label: 'Старые' },
      { id: 'reset', label: 'Сбросить' },
    ],
  }),
  useHomeNotificationPushPrompt: () => ({
    modalVisible: false,
    modalTitle: '',
    modalBody: '',
    queueCurrent: 1,
    queueTotal: 1,
    pagerDots: null,
    bodyPreviewSeen: false,
    onQueuePrev: () => undefined,
    onQueueNext: () => undefined,
    primaryLabel: 'Перейти в ленту',
    secondaryLabel: 'Закрыть',
    onPrimaryPress: () => undefined,
    onSecondaryPress: () => undefined,
    primaryLoading: false,
  }),
  useHomeBackendViewModel: () => ({
    vm: {
      title: 'Главная',
      subtitle: 'Подзаголовок',
      categories: [
        {
          id: 'cat-transport',
          label: 'Транспорт',
          offer: { id: 'transport-1', title: 'О1', subtitle: 'описание', priceText: '' },
        },
        {
          id: 'cat-real-estate',
          label: 'Недвижимость',
          offer: { id: 'real-estate-1', title: 'О2', subtitle: 'описание', priceText: '' },
        },
      ],
      accordionTitle: 'Аккордеон',
      accordionItems: [{ id: 'a1', title: 'Карта 1', subtitle: 'текст', priceText: '' }],
      featuredTitle: 'Избранное',
      featuredItems: [{ id: 'f1', title: 'Ф1', subtitle: 'ф', priceText: '' }],
      recommendationsTitle: 'Рекомендации',
      recommendationsItems: [{ id: 'r1', title: 'Р1', subtitle: 'р', priceText: '' }],
    },
    isInitialLoading: false,
    isFetching: false,
    isAllEmpty: false,
    status: {
      subcategories: { isLoading: false, isError: false, isEmpty: false },
      accordion: { isLoading: false, isError: false, isEmpty: false },
      featured: { isLoading: false, isError: false, isEmpty: false },
      recommendations: { isLoading: false, isError: false, isEmpty: false },
    },
    canLoadMoreRecommendations: false,
    onLoadMoreRecommendations: () => undefined,
    onRetryAll: () => undefined,
  }),
  useHomeNavigationHandlers: (
    homeNavigation: { push: (screen: string, params?: unknown) => void },
    appNavigation: { navigate: (screen: string, params?: unknown) => void }
  ) => ({
    onPressItem: (item: { id: string }) => appNavigation.navigate('Details', { itemId: item.id }),
    onPressCategory: (category: { id: string; label: string }) => {
      homeNavigation.push('HomeSubcategories', { categoryId: category.id, title: category.label });
    },
    onPressNotifications: () => appNavigation.navigate('Notifications'),
  }),
  useHomeHeaderActions: (params: { onPressNotifications: () => void }) => [
    {
      key: 'notifications',
      testID: 'home-subcategories-notifications-button',
      accessibilityLabel: 'Уведомления',
      icon: { ios: 'bell', android: 'notifications', web: 'notifications' } as const,
      onPress: params.onPressNotifications,
      badge: 'dot',
    },
  ],
}));

jest.mock('@/api/notification', () => ({
  useNotificationUnreadCountQuery: () => ({ data: { count: 0 } }),
}));

jest.mock('expo-symbols', () => {
  const React = require('react');
  const { View } = require('react-native');
  return { SymbolView: () => React.createElement(View) };
});

jest.mock('react-native-reanimated-carousel', () => {
  const React = require('react');
  const { View } = require('react-native');

  function MockCarousel({
    data,
    renderItem,
  }: {
    data: { id: string }[];
    renderItem: (a: { item: unknown }) => React.ReactNode;
  }) {
    return (
      <View testID='home-accordion-carousel-mock'>
        {data.map((item) => (
          <View key={item.id}>{renderItem({ item })}</View>
        ))}
      </View>
    );
  }

  return { __esModule: true, default: MockCarousel };
});

jest.mock('react-native-reanimated', () => ({
  __esModule: true,
  default: {},
  useSharedValue: (initial: number) => ({ value: initial }),
  interpolate: (_value: number, _inputRange: number[], outputRange: number[]) =>
    outputRange[Math.min(2, outputRange.length - 1)] ?? 0,
  Extrapolation: { CLAMP: 'clamp' },
}));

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

const defaultRoute = { params: { categoryId: 'hub-cat', title: 'Услуги' } as const };

function makeHomeNavigation(overrides?: Partial<{ canGoBack: () => boolean }>) {
  const navigate = jest.fn();
  const push = jest.fn();
  const goBack = jest.fn();
  const canGoBack = overrides?.canGoBack ?? (() => false);
  return { navigate, push, goBack, canGoBack };
}

describe('HomeScreen (Home.connected)', () => {
  beforeEach(() => {
    mockNavigateToHomeSearchOrFilters.mockClear();
    mockCanGoBack.mockReturnValue(false);
    mockGoBack.mockClear();
    mockAppNavigate = jest.fn();
    (navigateToMenuHome as jest.MockedFunction<typeof navigateToMenuHome>).mockClear();
  });

  it('guards missing categoryId: falls back to MenuHome when cannot go back', async () => {
    const homeNav = makeHomeNavigation({ canGoBack: () => false });
    mockCanGoBack.mockReturnValue(false);

    render(
      <LinguiProvider>
        <HomeScreen navigation={homeNav as never} route={{ params: undefined } as never} />
      </LinguiProvider>
    );

    await waitFor(() => expect(navigateToMenuHome).toHaveBeenCalledTimes(1));
  });

  it('guards missing categoryId: calls goBack when canGoBack', async () => {
    const homeNav = makeHomeNavigation({ canGoBack: () => true });
    mockCanGoBack.mockReturnValue(true);

    render(
      <LinguiProvider>
        <HomeScreen navigation={homeNav as never} route={{ params: undefined } as never} />
      </LinguiProvider>
    );

    await waitFor(() => expect(homeNav.goBack).toHaveBeenCalledTimes(1));
  });

  it('navigates to Notifications when user taps header bell button', () => {
    const homeNav = makeHomeNavigation();

    const { getByTestId } = render(
      <LinguiProvider>
        <HomeScreen navigation={homeNav as never} route={defaultRoute as never} />
      </LinguiProvider>
    );

    fireEvent.press(getByTestId('home-subcategories-notifications-button'));

    expect(mockAppNavigate).toHaveBeenCalledWith('Notifications');
  });

  it('navigates to HomeSubcategories when user taps a category chip', () => {
    const homeNav = makeHomeNavigation();

    const { getByTestId } = render(
      <LinguiProvider>
        <HomeScreen navigation={homeNav as never} route={defaultRoute as never} />
      </LinguiProvider>
    );

    fireEvent.press(getByTestId('home-subcategory-cat-transport'));

    expect(homeNav.push).toHaveBeenCalledWith('HomeSubcategories', {
      categoryId: 'cat-transport',
      title: 'Транспорт',
    });
  });

  it('navigates to HomeSubcategories when user taps the real estate category chip', () => {
    const homeNav = makeHomeNavigation();

    const { getAllByTestId } = render(
      <LinguiProvider>
        <HomeScreen navigation={homeNav as never} route={defaultRoute as never} />
      </LinguiProvider>
    );

    fireEvent.press(getAllByTestId('home-subcategory-cat-real-estate')[0]);

    expect(homeNav.push).toHaveBeenCalledWith('HomeSubcategories', {
      categoryId: 'cat-real-estate',
      title: 'Недвижимость',
    });
  });

  it('opens CategoryFilters via navigateToHomeSearchOrFilters with category context', () => {
    const homeNav = makeHomeNavigation();

    const { getByTestId } = render(
      <LinguiProvider>
        <HomeScreen navigation={homeNav as never} route={defaultRoute as never} />
      </LinguiProvider>
    );

    fireEvent.press(getByTestId('home-subcategories-search-menu'));

    expect(mockNavigateToHomeSearchOrFilters).toHaveBeenCalledWith(
      expect.objectContaining({ navigate: homeNav.navigate }),
      { initialCategoryId: 'hub-cat', initialCategoryLabel: 'Услуги' }
    );
  });

  it('calls goBack when categoryId is missing and can go back', async () => {
    const homeNav = makeHomeNavigation({ canGoBack: () => true });

    render(
      <LinguiProvider>
        <HomeScreen navigation={homeNav as never} route={{ params: undefined } as never} />
      </LinguiProvider>
    );

    await waitFor(() => expect(homeNav.goBack).toHaveBeenCalled());
  });

  it('redirects to MenuHome when categoryId is missing and cannot go back', async () => {
    const homeNav = makeHomeNavigation({ canGoBack: () => false });

    render(
      <LinguiProvider>
        <HomeScreen navigation={homeNav as never} route={{ params: undefined } as never} />
      </LinguiProvider>
    );

    await waitFor(() => expect(navigateToMenuHome).toHaveBeenCalledTimes(1));
  });
});
