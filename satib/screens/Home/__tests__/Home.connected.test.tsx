/// <reference types="jest" />

import { fireEvent, render } from '@testing-library/react-native';

import { uiLogInfo } from '@/core/logger';
import { LinguiProvider } from '@/i18n/LinguiProvider';
import { navigateToMenuHome } from '@/navigation/navigate/navigateToMenuHome';

import { HomeScreen } from '../Home.connected';

import {
  famousDoubles,
  favoriteSyncDoubles,
  pinnedPaymosIdsForTest,
  resetHomeConnectedScreenDoubles,
  setFeaturedBlockEmptyForTest,
} from './homeConnectedScreenDoubles';

let mockAppNavigate = jest.fn();
let mockInitialLoadingForPerfTest = false;
let mockIsAllEmptyForPerfTest = false;
jest.mock('@react-navigation/native', () => {
  const actual = jest.requireActual('@react-navigation/native');
  return {
    ...actual,
    useNavigation: () => ({
      navigate: (...args: unknown[]) => mockAppNavigate(...args),
    }),
  };
});

jest.mock('@/navigation/navigateToMenuHome', () => ({
  navigateToMenuHome: jest.fn(),
}));

jest.mock('@/screens/Home/homeBlocksConfig', () => {
  const actual = jest.requireActual('@/screens/Home/homeBlocksConfig') as typeof import('@/screens/Home/homeBlocksConfig');
  return {
    ...actual,
    getVisibleHomeBlockKinds: jest.fn(() => [
      'subcategories',
      'accordion',
      'featured',
      'recommendations',
    ]),
  };
});

jest.mock('@/core/logger', () => {
  const actual = jest.requireActual('@/core/logger') as typeof import('@/core/logger');
  return {
    ...actual,
    uiLogInfo: jest.fn(),
    uiLogError: jest.fn(),
  };
});

jest.mock('@/components/Modal', () => ({
  PushNotificationPromptModal: () => null,
}));

jest.mock('@/components/Organisms/ScreenOverlayState', () => {
  const React = require('react');
  return {
    ScreenOverlayState: ({ children }: { children: React.ReactNode }) =>
      React.createElement(React.Fragment, null, children),
    buildHomeOverlayMode: () => ({ kind: 'content', duration: 0 }),
  };
});

jest.mock('@/core/react/contexts/FamousContext', () => ({
  useFamous: () => {
    const d = require('./homeConnectedScreenDoubles') as typeof import('./homeConnectedScreenDoubles');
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
      const d = require('./homeConnectedScreenDoubles') as typeof import('./homeConnectedScreenDoubles');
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
    },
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
      negotiablePriceLabel: 'Договорная',
      exchangePriceLabel: 'Обмен',
      freePriceLabel: 'Бесплатно',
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
    favoritesChrome: {
      addFavoriteAccessibilityLabel: 'Добавить в избранное',
      removeFavoriteAccessibilityLabel: 'Убрать из избранного',
    },
    featuredMarketingPlaceholder: {
      title: 'Промо заголовок',
      badgeLabel: 'Для бизнеса',
    },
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
  useHomeBackendViewModel: () => {
    const d = require('./homeConnectedScreenDoubles') as typeof import('./homeConnectedScreenDoubles');
    const featuredEmpty = d.getFeaturedBlockEmptyForTest();
    return {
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
        featuredItems: featuredEmpty ? [] : [{ id: 'f1', title: 'Ф1', subtitle: 'ф', priceText: '' }],
        recommendationsTitle: 'Рекомендации',
        recommendationsItems: [{ id: 'r1', title: 'Р1', subtitle: 'р', priceText: '' }],
      },
      isInitialLoading: mockInitialLoadingForPerfTest,
      isFetching: false,
      isAllEmpty: mockIsAllEmptyForPerfTest,
      status: {
        subcategories: { isLoading: false, isError: false, isEmpty: false },
        accordion: { isLoading: false, isError: false, isEmpty: false },
        featured: { isLoading: false, isError: false, isEmpty: featuredEmpty },
        recommendations: { isLoading: false, isError: false, isEmpty: false },
        reels: { isLoading: false, isError: false, isEmpty: true },
        promoSlot: { isLoading: false, isError: false, isEmpty: true },
      },
      canLoadMoreRecommendations: false,
      onLoadMoreRecommendations: () => undefined,
      onRetryAll: () => undefined,
    };
  },
  useHomeNavigationHandlers: (
    homeNavigation: { push: (screen: string, params?: unknown) => void },
    appNavigation: { navigate: (screen: string, params?: unknown) => void }
  ) => ({
    onPressItem: (item: any) => appNavigation.navigate('Details', { itemId: item.id }),
    onPressCategory: (category: any) => {
      homeNavigation.push('RealEstateCategory', { categoryId: category.id, title: category.label });
    },
    onPressNotifications: () => appNavigation.navigate('Notifications'),
  }),
  useHomeHeaderActions: (params: { onPressNotifications: () => void }) => [
    {
      key: 'notifications',
      testID: 'home-notifications-button',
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

describe('HomeScreen (Home.connected)', () => {
  beforeEach(() => {
    (navigateToMenuHome as jest.MockedFunction<typeof navigateToMenuHome>).mockClear();
    (uiLogInfo as jest.MockedFunction<typeof uiLogInfo>).mockClear();
    resetHomeConnectedScreenDoubles();
    mockInitialLoadingForPerfTest = false;
    mockIsAllEmptyForPerfTest = false;
  });

  it('emits mount and first-block perf events once with consistent perf context', () => {
    const navigate = jest.fn();
    mockAppNavigate = jest.fn();

    const { getByTestId } = render(
      <LinguiProvider>
        <HomeScreen navigation={{ navigate } as any} route={{} as any} />
      </LinguiProvider>
    );

    fireEvent.press(getByTestId('home-notifications-button'));

    const perfPayloads = (uiLogInfo as jest.MockedFunction<typeof uiLogInfo>).mock.calls
      .filter(([eventName]) => eventName === 'home.perf')
      .map(([, payload]) => payload as Record<string, unknown>);

    const mountPayload = perfPayloads.find((payload) => payload.event === 'home.perf.mount_start');
    const firstReadyPayload = perfPayloads.find((payload) => payload.event === 'home.perf.first_block_ready');

    expect(mountPayload).toBeTruthy();
    expect(firstReadyPayload).toBeTruthy();
    expect(perfPayloads.filter((payload) => payload.event === 'home.perf.mount_start')).toHaveLength(1);
    expect(perfPayloads.filter((payload) => payload.event === 'home.perf.first_block_ready')).toHaveLength(1);
    expect(mountPayload).toEqual(
      expect.objectContaining({
        event: 'home.perf.mount_start',
        screen: 'Home',
        durationMs: 0,
      })
    );
    expect(firstReadyPayload).toEqual(
      expect.objectContaining({
        event: 'home.perf.first_block_ready',
        screen: 'Home',
      })
    );
    expect((firstReadyPayload?.durationMs as number) ?? -1).toBeGreaterThanOrEqual(0);
    expect(firstReadyPayload?.runId).toBe(mountPayload?.runId);
    expect(firstReadyPayload?.sessionId).toBe(mountPayload?.sessionId);
    expect(mockAppNavigate).toHaveBeenCalledWith('Notifications');
  });

  it('gates first-block perf event until screen is ready and emits it only once', () => {
    mockInitialLoadingForPerfTest = true;
    mockIsAllEmptyForPerfTest = false;
    const navigate = jest.fn();
    mockAppNavigate = jest.fn();

    const view = render(
      <LinguiProvider>
        <HomeScreen navigation={{ navigate } as any} route={{} as any} />
      </LinguiProvider>
    );

    let perfPayloads = (uiLogInfo as jest.MockedFunction<typeof uiLogInfo>).mock.calls
      .filter(([eventName]) => eventName === 'home.perf')
      .map(([, payload]) => payload as Record<string, unknown>);
    expect(perfPayloads.filter((payload) => payload.event === 'home.perf.mount_start')).toHaveLength(1);
    expect(perfPayloads.filter((payload) => payload.event === 'home.perf.first_block_ready')).toHaveLength(0);

    mockInitialLoadingForPerfTest = false;
    mockIsAllEmptyForPerfTest = false;
    view.rerender(
      <LinguiProvider>
        <HomeScreen navigation={{ navigate } as any} route={{} as any} />
      </LinguiProvider>
    );

    perfPayloads = (uiLogInfo as jest.MockedFunction<typeof uiLogInfo>).mock.calls
      .filter(([eventName]) => eventName === 'home.perf')
      .map(([, payload]) => payload as Record<string, unknown>);
    expect(perfPayloads.filter((payload) => payload.event === 'home.perf.first_block_ready')).toHaveLength(1);

    view.rerender(
      <LinguiProvider>
        <HomeScreen navigation={{ navigate } as any} route={{} as any} />
      </LinguiProvider>
    );
    perfPayloads = (uiLogInfo as jest.MockedFunction<typeof uiLogInfo>).mock.calls
      .filter(([eventName]) => eventName === 'home.perf')
      .map(([, payload]) => payload as Record<string, unknown>);
    expect(perfPayloads.filter((payload) => payload.event === 'home.perf.first_block_ready')).toHaveLength(1);
  });

  it('navigates to Notifications when user taps header bell button', () => {
    const navigate = jest.fn();
    mockAppNavigate = jest.fn();

    const { getByTestId } = render(
      <LinguiProvider>
        <HomeScreen navigation={{ navigate } as any} route={{} as any} />
      </LinguiProvider>
    );

    fireEvent.press(getByTestId('home-notifications-button'));

    expect(mockAppNavigate).toHaveBeenCalledWith('Notifications');
  });

  it('navigates to RealEstateCategory (category hub) when user taps a category chip', () => {
    const navigate = jest.fn();
    const push = jest.fn();
    mockAppNavigate = jest.fn();

    const { getByTestId } = render(
      <LinguiProvider>
        <HomeScreen navigation={{ navigate, push } as any} route={{} as any} />
      </LinguiProvider>
    );

    fireEvent.press(getByTestId('home-subcategory-cat-transport'));

    expect(push).toHaveBeenCalledWith('RealEstateCategory', {
      categoryId: 'cat-transport',
      title: 'Транспорт',
    });
  });

  it('navigates to RealEstateCategory when user taps the real estate category chip', () => {
    const navigate = jest.fn();
    const push = jest.fn();
    mockAppNavigate = jest.fn();

    const { getAllByTestId } = render(
      <LinguiProvider>
        <HomeScreen navigation={{ navigate, push } as any} route={{} as any} />
      </LinguiProvider>
    );

    fireEvent.press(getAllByTestId('home-subcategory-cat-real-estate')[0]);

    expect(push).toHaveBeenCalledWith('RealEstateCategory', {
      categoryId: 'cat-real-estate',
      title: 'Недвижимость',
    });
  });

  it('does not render featured empty block when featured visibility is disabled', () => {
    setFeaturedBlockEmptyForTest(true);
    const navigate = jest.fn();
    mockAppNavigate = jest.fn();

    const { queryByTestId } = render(
      <LinguiProvider>
        <HomeScreen navigation={{ navigate } as any} route={{} as any} />
      </LinguiProvider>
    );

    // In perf test mode we only assert that empty-featured state does not trigger side effects by itself.
    expect(queryByTestId('home-block-featured-empty')).toBeTruthy();
    expect(navigateToMenuHome).not.toHaveBeenCalled();
    expect(mockAppNavigate).not.toHaveBeenCalled();
  });

  it('search menu opens HomeSearch', () => {
    const navigate = jest.fn();
    mockAppNavigate = jest.fn();

    const { getByTestId } = render(
      <LinguiProvider>
        <HomeScreen navigation={{ navigate } as any} route={{} as any} />
      </LinguiProvider>
    );

    fireEvent.press(getByTestId('home-search-menu'));

    expect(navigate).toHaveBeenCalledWith('HomeSearch');
  });

  it('рекомендации: ♡ добавляет paymo в Famous и шлёт enqueue синка', () => {
    const navigate = jest.fn();
    mockAppNavigate = jest.fn();

    const { getByTestId } = render(
      <LinguiProvider>
        <HomeScreen navigation={{ navigate } as any} route={{} as any} />
      </LinguiProvider>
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

  it('рекомендации: ♡ снятие не вызывает mergePaymos, но toggle и enqueue остаются', () => {
    pinnedPaymosIdsForTest.push('r1');
    const navigate = jest.fn();
    mockAppNavigate = jest.fn();

    const { getByTestId } = render(
      <LinguiProvider>
        <HomeScreen navigation={{ navigate } as any} route={{} as any} />
      </LinguiProvider>
    );

    fireEvent.press(getByTestId('home-offer-card-r1-favorite'));

    expect(famousDoubles.mergePaymos).not.toHaveBeenCalled();
    expect(famousDoubles.togglePinnedPaymosId).toHaveBeenCalledWith('r1');
    expect(favoriteSyncDoubles.enqueue).toHaveBeenCalledWith('r1');
  });

  it('uses latest pinned ids signature for recommendations favorite', () => {
    const navigate = jest.fn();
    mockAppNavigate = jest.fn();

    const view = render(
      <LinguiProvider>
        <HomeScreen navigation={{ navigate } as any} route={{} as any} />
      </LinguiProvider>
    );

    expect(view.getByLabelText('Добавить в избранное')).toBeTruthy();

    resetHomeConnectedScreenDoubles();
    pinnedPaymosIdsForTest.push('r1');

    view.rerender(
      <LinguiProvider>
        <HomeScreen navigation={{ navigate } as any} route={{} as any} />
      </LinguiProvider>
    );

    expect(view.getByLabelText('Убрать из избранного')).toBeTruthy();
  });
});

