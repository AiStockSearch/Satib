/// <reference types="jest" />

import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { navigateToMenuHome } from '@/navigation/navigate/navigateToMenuHome';
import { AppRestyleProvider } from '@/theme';

import { HomeSubcategoriesEntryScreen } from '../HomeSubcategories.connected';

import {
  famousDoubles,
  favoriteSyncDoubles,
  pinnedPaymosIdsForTest,
  resetHomeSubcategoriesConnectedScreenDoubles,
} from './homeSubcategoriesConnectedScreenDoubles';

let mockAppNavigate = jest.fn();
const mockResolveListingToolbarState = jest.fn();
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
    /** `useFocusEffect` требует `NavigationContainer`; в юнит-тестах достаточно no-op. */
    useFocusEffect: () => {},
  };
});

jest.mock('@/navigation/navigate/navigateToMenuHome', () => ({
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

jest.mock('@/screens/_shared/listingToolbar/listingToolbarState', () => ({
  resolveListingToolbarState: (...args: unknown[]) => mockResolveListingToolbarState(...args),
}));

jest.mock('@/components/Modal', () => ({
  PushNotificationPromptModal: () => null,
}));

jest.mock('@/screens/Home/homeBlocksConfig', () => {
  const actual = jest.requireActual('@/screens/Home/homeBlocksConfig') as typeof import('@/screens/Home/homeBlocksConfig');
  return {
    ...actual,
    getVisibleHomeBlockKinds: jest.fn(() => ['subcategories', 'featured', 'recommendations']),
  };
});

jest.mock('@/core/react/contexts/FamousContext', () => ({
  useFamous: () => {
    const d = require('./homeSubcategoriesConnectedScreenDoubles') as typeof import('./homeSubcategoriesConnectedScreenDoubles');
    return {
      state: { pinnedPaymosIds: d.pinnedPaymosIdsForTest, paymos: [] },
      actions: d.famousDoubles,
    };
  },
}));

jest.mock('@/features/favorites/react/useFavoriteCommands', () => {
  const domain = jest.requireActual('@/features/favorites/domain') as typeof import('@/features/favorites/domain');
  return {
    useFavoriteCommands: () => {
      const d =
        require('./homeSubcategoriesConnectedScreenDoubles') as typeof import('./homeSubcategoriesConnectedScreenDoubles');
      return {
        toggleFavoriteFromListingCard: (item: {
          id: string;
          title?: string;
          priceText?: string;
          subtitle?: string;
        }) => {
          const id = item.id.trim();
          if (!id.length) return;
          const isCurrentlyPinned = d.pinnedPaymosIdsForTest.includes(id);
          if (domain.shouldMergePaymoBeforePinToggle(isCurrentlyPinned)) {
            d.famousDoubles.mergePaymos([domain.buildPaymosItemFromListingCard(item)]);
          }
          d.famousDoubles.togglePinnedPaymosId(id);
          d.favoriteSyncDoubles.enqueue(id);
        },
      };
    },
  };
});

jest.mock('../hooks', () => ({
  useHomeCustomText: () => ({
    headerCopy: { searchTitle: 'Поиск', searchPlaceholder: 'Поиск...' },
    screenCopy: {
      initialLoadingTitle: 'Загрузка...',
      initialLoadingSubtitle: 'Не надо печалиться, мы уже работаем над этим делом и готовим списки для отображения',
      emptyTitle: 'Добавьте объявление',
      emptySubtitle: 'Новые объявления появятся позже в этом разделе после модерации и утверждения',
      emptyBackLabel: 'Назад',
      recommendationsEmptyText: 'Пусто',
      recommendationsEmptyDescription: 'Описание',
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
      urgentBadge: 'Срочноe',
      highlightedBadge: 'Топ',
      negotiablePriceLabel: 'Договорная',
      exchangePriceLabel: 'Обмен',
      freePriceLabel: 'Бесплатно',
    },
    favoritesChrome: {
      addFavoriteAccessibilityLabel: 'Добавить в избранное',
      removeFavoriteAccessibilityLabel: 'Убрать из избранного',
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
      { id: 'date_desc', label: 'Сначала новые' },
      { id: 'date_asc', label: 'Сначала старые' },
      { id: 'popular', label: 'Популярные' },
      { id: 'reset', label: 'Сбросить' },
    ],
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

function renderWithProviders(ui: React.ReactElement) {
  return render(
    <LinguiProvider>
      <AppRestyleProvider forcedScheme='light'>{ui}</AppRestyleProvider>
    </LinguiProvider>
  );
}

function makeHomeNavigation(overrides?: Partial<{ canGoBack: () => boolean }>) {
  const navigate = jest.fn();
  const push = jest.fn();
  const goBack = jest.fn();
  const canGoBack = overrides?.canGoBack ?? (() => false);
  return { navigate, push, goBack, canGoBack };
}

describe('HomeSubcategoriesEntryScreen (HomeSubcategories.connected)', () => {
  beforeEach(() => {
    mockCanGoBack.mockReturnValue(false);
    mockGoBack.mockClear();
    mockAppNavigate = jest.fn();
    (navigateToMenuHome as jest.MockedFunction<typeof navigateToMenuHome>).mockClear();
    resetHomeSubcategoriesConnectedScreenDoubles();
    mockResolveListingToolbarState.mockReset();
    mockResolveListingToolbarState.mockReturnValue({
      sortActive: false,
      filtersActive: false,
      filtersBadgeVisible: false,
    });
  });

  it('invalid route: primary CTA calls MenuHome when stack cannot go back', () => {
    const homeNav = makeHomeNavigation({ canGoBack: () => false });

    const { getByTestId } = render(
      <LinguiProvider>
        <HomeSubcategoriesEntryScreen navigation={homeNav as never} route={{ params: undefined } as never} />
      </LinguiProvider>
    );

    fireEvent.press(getByTestId('home-subcategories-not-found-primary'));
    expect(navigateToMenuHome).toHaveBeenCalledTimes(1);
  });

  it('invalid route: primary CTA calls goBack when stack can go back', () => {
    const homeNav = makeHomeNavigation({ canGoBack: () => true });

    const { getByTestId } = render(
      <LinguiProvider>
        <HomeSubcategoriesEntryScreen navigation={homeNav as never} route={{ params: undefined } as never} />
      </LinguiProvider>
    );

    fireEvent.press(getByTestId('home-subcategories-not-found-primary'));
    expect(homeNav.goBack).toHaveBeenCalledTimes(1);
    expect(navigateToMenuHome).not.toHaveBeenCalled();
  });

  it('navigates to Notifications when user taps header bell button', () => {
    const homeNav = makeHomeNavigation();

    const { getByTestId } = renderWithProviders(
      <HomeSubcategoriesEntryScreen navigation={homeNav as never} route={defaultRoute as never} />
    );

    fireEvent.press(getByTestId('home-subcategories-notifications-button'));

    expect(mockAppNavigate).toHaveBeenCalledWith('Notifications');
  });

  it('navigates to HomeSubcategories when user taps a category chip', () => {
    const homeNav = makeHomeNavigation();

    const { getByTestId } = renderWithProviders(
      <HomeSubcategoriesEntryScreen navigation={homeNav as never} route={defaultRoute as never} />
    );

    fireEvent.press(getByTestId('home-subcategory-cat-transport'));

    expect(homeNav.push).toHaveBeenCalledWith('HomeSubcategories', {
      categoryId: 'cat-transport',
      title: 'Транспорт',
    });
  });

  it('navigates to HomeSubcategories when user taps the real estate category chip', () => {
    const homeNav = makeHomeNavigation();

    const { getAllByTestId } = renderWithProviders(
      <HomeSubcategoriesEntryScreen navigation={homeNav as never} route={defaultRoute as never} />
    );

    fireEvent.press(getAllByTestId('home-subcategory-cat-real-estate')[0]);

    expect(homeNav.push).toHaveBeenCalledWith('HomeSubcategories', {
      categoryId: 'cat-real-estate',
      title: 'Недвижимость',
    });
  });

  it('does not render featured and accordion blocks when default visibility flags are false', () => {
    const homeNav = makeHomeNavigation();
    const { getVisibleHomeBlockKinds } = require('@/screens/Home/homeBlocksConfig') as {
      getVisibleHomeBlockKinds: jest.Mock;
    };
    getVisibleHomeBlockKinds.mockReturnValueOnce(['subcategories', 'recommendations']);

    const { queryByTestId } = renderWithProviders(
      <HomeSubcategoriesEntryScreen navigation={homeNav as never} route={defaultRoute as never} />
    );

    expect(queryByTestId('home-subcategories-block-featured')).toBeNull();
    expect(queryByTestId('home-subcategories-block-accordion')).toBeNull();
  });

  it('search menu delegates to MenuHome via app navigation helper', () => {
    const homeNav = makeHomeNavigation();

    const { getByTestId } = renderWithProviders(
      <HomeSubcategoriesEntryScreen navigation={homeNav as never} route={defaultRoute as never} />
    );

    fireEvent.press(getByTestId('home-subcategories-search-menu'));
    expect(navigateToMenuHome).toHaveBeenCalledTimes(1);
    expect(navigateToMenuHome).toHaveBeenCalledWith(
      expect.objectContaining({
        navigate: expect.any(Function),
      })
    );
    expect(homeNav.navigate).not.toHaveBeenCalled();
  });

  it('filters toolbar navigates to CategoryFilters with route category id and title', () => {
    const homeNav = makeHomeNavigation();

    const { getByTestId } = renderWithProviders(
      <HomeSubcategoriesEntryScreen navigation={homeNav as never} route={defaultRoute as never} />
    );

    fireEvent.press(getByTestId('home-subcategories-filters-button'));

    expect(homeNav.navigate).toHaveBeenCalledWith('CategoryFilters', {
      initialCategoryId: 'hub-cat',
      initialCategoryLabel: 'Услуги',
    });
  });

  it('shows filters badge when toolbar state marks filtersBadgeVisible', () => {
    mockResolveListingToolbarState.mockReturnValue({
      sortActive: false,
      filtersActive: true,
      filtersBadgeVisible: true,
    });
    const homeNav = makeHomeNavigation();
    const { getByTestId } = renderWithProviders(
      <HomeSubcategoriesEntryScreen navigation={homeNav as never} route={defaultRoute as never} />
    );

    expect(getByTestId('home-subcategories-filters-badge')).toBeTruthy();
  });

  it('does not show filters badge when only sort state is active', () => {
    mockResolveListingToolbarState.mockReturnValue({
      sortActive: true,
      filtersActive: false,
      filtersBadgeVisible: false,
    });
    const homeNav = makeHomeNavigation();
    const { queryByTestId } = renderWithProviders(
      <HomeSubcategoriesEntryScreen navigation={homeNav as never} route={defaultRoute as never} />
    );

    expect(queryByTestId('home-subcategories-filters-badge')).toBeNull();
  });

  it('рекомендации: ♡ добавляет paymo и шлёт enqueue синка', () => {
    const homeNav = makeHomeNavigation();

    const { getByTestId } = renderWithProviders(
      <HomeSubcategoriesEntryScreen navigation={homeNav as never} route={defaultRoute as never} />
    );

    fireEvent.press(getByTestId('home-offer-card-r1-favorite'));

    expect(famousDoubles.mergePaymos).toHaveBeenCalledTimes(1);
    expect(famousDoubles.mergePaymos.mock.calls[0][0]).toEqual([
      expect.objectContaining({
        id: 'r1',
        label: 'Р1',
        meta: expect.objectContaining({
          priceText: '',
          location: 'р',
        }),
      }),
    ]);
    expect(famousDoubles.togglePinnedPaymosId).toHaveBeenCalledWith('r1');
    expect(favoriteSyncDoubles.enqueue).toHaveBeenCalledWith('r1');
  });

  it('рекомендации: снятие ♡ не вызывает mergePaymos', () => {
    pinnedPaymosIdsForTest.push('r1');
    const homeNav = makeHomeNavigation();

    const { getByTestId } = renderWithProviders(
      <HomeSubcategoriesEntryScreen navigation={homeNav as never} route={defaultRoute as never} />
    );

    fireEvent.press(getByTestId('home-offer-card-r1-favorite'));

    expect(famousDoubles.mergePaymos).not.toHaveBeenCalled();
    expect(famousDoubles.togglePinnedPaymosId).toHaveBeenCalledWith('r1');
    expect(favoriteSyncDoubles.enqueue).toHaveBeenCalledWith('r1');
  });
});
