import React from 'react';
import { act, render } from '@testing-library/react-native';

const mockApplyNotificationActionResolution = jest.fn();

jest.mock('@/core/notifications/applyNotificationActionResolution', () => ({
  applyNotificationActionResolution: (...args: unknown[]) => mockApplyNotificationActionResolution(...args),
}));

import { QueryClientProvider } from '@tanstack/react-query';
import { createAppQueryClient } from '@/api/reactQuery/queryClient';
import { EventBus } from '@/core/events';
import * as pushStaging from '@/core/notifications/pushNotificationStaging';
import { AppCoreProvider } from '@/core/react/AppCoreProvider';
import { LinguiProvider } from '@/i18n/LinguiProvider';
import { AppRestyleProvider } from '@/theme';
import { APP_ROUTER } from '@/constants/ROUTER';

import { NotificationsScreen } from '../Notifications.connected';

let capturedProps: any;
let capturedActionModalProps: any;

jest.mock('../Notifications.screen', () => ({
  NotificationsView: (props: any) => {
    capturedProps = props;
    return null;
  },
}));
jest.mock('@/components/Modal/ActionModal', () => ({
  ActionModal: (props: any) => {
    capturedActionModalProps = props;
    return null;
  },
}));

const mockCanGoBack = jest.fn();
const mockGoBack = jest.fn();
const mockNavigate = jest.fn();
let mockIsSignedIn = true;

jest.mock('@react-navigation/native', () => {
  const React = require('react');
  return {
    useNavigation: () => ({
      canGoBack: mockCanGoBack,
      goBack: mockGoBack,
      navigate: mockNavigate,
    }),
    useFocusEffect: (cb: () => void | (() => void)) => {
      React.useEffect(() => {
        return cb();
      }, []);
    },
  };
});

jest.mock('@/navigation/auth/AuthContext', () => ({
  useAuth: () => ({
    isSignedIn: mockIsSignedIn,
    isAuthResolved: true,
    signIn: jest.fn(),
    signOut: jest.fn(),
  }),
}));

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 7, left: 0 }),
}));

const mockUseNotificationFeedQuery = jest.fn();
const mockUseMarkRead = jest.fn();
const mockUseDismiss = jest.fn();
const mockUseReadAll = jest.fn();

jest.mock('@/api/notification', () => ({
  useNotificationFeedQuery: (...args: any[]) => mockUseNotificationFeedQuery(...args),
  useMarkNotificationReadMutation: (...args: any[]) => mockUseMarkRead(...args),
  useDismissNotificationMutation: (...args: any[]) => mockUseDismiss(...args),
  useReadAllNotificationsMutation: (...args: any[]) => mockUseReadAll(...args),
  notificationFeedQueryKey: () => ['notification', 'feed'],
  notificationUnreadCountQueryKey: () => ['notification', 'unreadCount'],
}));

function renderNotifications() {
  const eventBus = new EventBus();
  const queryClient = createAppQueryClient();
  return render(
    <AppRestyleProvider forcedScheme='light'>
      <QueryClientProvider client={queryClient}>
        <LinguiProvider>
          <AppCoreProvider eventBus={eventBus}>
            <NotificationsScreen />
          </AppCoreProvider>
        </LinguiProvider>
      </QueryClientProvider>
    </AppRestyleProvider>
  );
}

describe('Notifications.connected', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockApplyNotificationActionResolution.mockClear();
    capturedProps = undefined;
    capturedActionModalProps = undefined;
    mockIsSignedIn = true;

    jest.useFakeTimers();
    jest.setSystemTime(new Date('2026-03-25T10:00:00.000Z'));

    mockUseNotificationFeedQuery.mockReturnValue({
      data: {
        pages: [
          {
            items: [
              {
                id: 'n1',
                createdAt: '2026-03-25T09:00:00.000Z',
                readAt: null,
                dismissedAt: null,
                ui: { title: 'T1', message: 'M1', level: 'INFO' },
              },
            ],
            nextCursor: null,
          },
        ],
      },
      hasNextPage: false,
      isFetchingNextPage: false,
      fetchNextPage: jest.fn(),
      isRefetching: false,
      isLoading: false,
      isError: false,
      refetch: jest.fn(),
    });

    mockUseMarkRead.mockReturnValue({ mutate: jest.fn() });
    mockUseDismiss.mockReturnValue({ mutate: jest.fn() });
    mockUseReadAll.mockReturnValue({ mutate: jest.fn() });
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('clears push staging on mount (TC-B3)', () => {
    mockCanGoBack.mockReturnValue(true);
    const spy = jest.spyOn(pushStaging, 'clearPushStagingStore').mockImplementation(() => {});
    renderNotifications();
    expect(spy).toHaveBeenCalledTimes(1);
    spy.mockRestore();
  });

  it('goBack when canGoBack=true', () => {
    mockCanGoBack.mockReturnValue(true);

    renderNotifications();

    capturedProps.onPressBack();

    expect(mockGoBack).toHaveBeenCalledTimes(1);
    expect(mockNavigate).not.toHaveBeenCalled();
  });

  it('navigate Home when canGoBack=false', () => {
    mockCanGoBack.mockReturnValue(false);

    renderNotifications();

    capturedProps.onPressBack();

    expect(mockNavigate).toHaveBeenCalledWith(APP_ROUTER.Home, {
      screen: APP_ROUTER.HomeFeed,
    });
    expect(mockGoBack).not.toHaveBeenCalled();
  });

  it('passes initial items to view', () => {
    mockCanGoBack.mockReturnValue(false);

    renderNotifications();

    expect(capturedProps.copy.headerTitle).toBe('Уведомления');
    expect(Array.isArray(capturedProps.sections)).toBe(true);
    expect(capturedProps.sections).toHaveLength(1);
    expect(capturedProps.sections[0].title).toBe('Сегодня');
    expect(capturedProps.sections[0].data).toHaveLength(1);
  });

  it('opens action modal for tapped notification', () => {
    mockCanGoBack.mockReturnValue(false);

    renderNotifications();

    expect(capturedActionModalProps.visible).toBe(false);

    act(() => {
      capturedProps.onPressNotification(capturedProps.sections[0].data[0]);
    });
    expect(capturedActionModalProps.visible).toBe(true);
    expect(capturedActionModalProps.testIDPrefix).toBe('notification-details-modal');
  });

  it('passes isFeedError=true when feed query failed with no cached data', () => {
    mockCanGoBack.mockReturnValue(false);
    const refetch = jest.fn();
    mockUseNotificationFeedQuery.mockReturnValue({
      data: undefined,
      isError: true,
      isLoading: false,
      hasNextPage: false,
      isFetchingNextPage: false,
      fetchNextPage: jest.fn(),
      isRefetching: false,
      refetch,
    });

    renderNotifications();

    expect(capturedProps.isFeedError).toBe(true);
    expect(capturedProps.copy.feedErrorTitle).toBe('Не удалось загрузить уведомления');
  });

  it('passes isInitialLoading=true when first page is loading without cache', () => {
    mockCanGoBack.mockReturnValue(false);
    mockUseNotificationFeedQuery.mockReturnValue({
      data: undefined,
      isError: false,
      isLoading: true,
      hasNextPage: false,
      isFetchingNextPage: false,
      fetchNextPage: jest.fn(),
      isRefetching: false,
      refetch: jest.fn(),
    });

    renderNotifications();

    expect(capturedProps.isInitialLoading).toBe(true);
    expect(capturedProps.isFeedError).toBe(false);
    expect(capturedProps.copy.initialLoadingTitle).toBe('Загрузка...');
  });

  it('passes onRefresh as retry handler and triggers refetch', () => {
    mockCanGoBack.mockReturnValue(false);
    const refetch = jest.fn();
    mockUseNotificationFeedQuery.mockReturnValue({
      data: undefined,
      isError: true,
      isLoading: false,
      hasNextPage: false,
      isFetchingNextPage: false,
      fetchNextPage: jest.fn(),
      isRefetching: false,
      refetch,
    });

    renderNotifications();

    act(() => {
      capturedProps.onRefresh();
    });

    expect(capturedProps.isFeedError).toBe(true);
    expect(typeof capturedProps.onRefresh).toBe('function');
    expect(refetch).toHaveBeenCalledTimes(1);
  });

  it('shows tertiary CTA when actionUrl resolves and applies resolution on press', () => {
    mockCanGoBack.mockReturnValue(false);
    mockUseNotificationFeedQuery.mockReturnValue({
      data: {
        pages: [
          {
            items: [
              {
                id: 'n1',
                createdAt: '2026-03-25T09:00:00.000Z',
                readAt: null,
                dismissedAt: null,
                ui: {
                  title: 'T1',
                  message: 'M1',
                  level: 'INFO',
                  actionUrl: 'satib://notifications',
                  actionLabel: 'Open inbox',
                },
              },
            ],
            nextCursor: null,
          },
        ],
      },
      hasNextPage: false,
      isFetchingNextPage: false,
      fetchNextPage: jest.fn(),
      isRefetching: false,
      isLoading: false,
      isError: false,
      refetch: jest.fn(),
    });

    renderNotifications();

    act(() => {
      capturedProps.onPressNotification(capturedProps.sections[0].data[0]);
    });

    expect(capturedActionModalProps.tertiaryLabel).toBe('Open inbox');
    expect(typeof capturedActionModalProps.onTertiaryPress).toBe('function');

    act(() => {
      capturedActionModalProps.onTertiaryPress();
    });

    expect(mockApplyNotificationActionResolution).toHaveBeenCalledWith(
      expect.objectContaining({ kind: 'navigate', payload: expect.objectContaining({ screen: 'Notifications' }) }),
      { isSignedIn: true }
    );
  });
});

