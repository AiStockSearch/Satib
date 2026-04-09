/// <reference types="jest" />

import React from 'react';
import { act, renderHook, waitFor } from '@testing-library/react-native';
import { QueryClientProvider } from '@tanstack/react-query';
import { AxiosError } from 'axios';

import { createAppQueryClient } from '@/api/reactQuery/queryClient';
import { EventBus } from '@/core/events';
import { PUSH_NON_CHAT_CHAT_ID } from '@/core/notifications/pushNotificationConstants';
import {
  __resetPushNotificationStagingStorageForTests,
  recordPushStagingFromDelivery,
} from '@/core/notifications/pushNotificationStaging';
import { AppCoreProvider } from '@/core/react/AppCoreProvider';
import { LinguiProvider } from '@/i18n/LinguiProvider';

import { useHomeNotificationPushPrompt } from '../useHomeNotificationPushPrompt';

const mockAuthState = { isSignedIn: true };

jest.mock('@/navigation/auth/AuthContext', () => ({
  useAuth: () => ({
    get isSignedIn() {
      return mockAuthState.isSignedIn;
    },
    isAuthResolved: true,
    signIn: jest.fn(),
    signOut: jest.fn(),
  }),
}));

jest.mock('@react-navigation/native', () => {
  const React = require('react');
  return {
    useFocusEffect: (cb: () => void | (() => void)) => {
      React.useEffect(() => {
        const out = cb();
        return typeof out === 'function' ? out : undefined;
      }, []);
    },
  };
});

const mockMarkRead = jest.fn();

jest.mock('@/api/notification/notificationApi', () => ({
  notificationApi: {
    getFeed: jest.fn().mockResolvedValue({
      items: [
        {
          id: 'n1',
          createdAt: '2026-01-01T00:00:00.000Z',
          readAt: null,
          dismissedAt: null,
          ui: { title: 'Feed T', message: 'Feed M' },
        },
        {
          id: 'n2',
          createdAt: '2026-01-01T00:00:00.000Z',
          readAt: null,
          dismissedAt: null,
          ui: { title: 'Second', message: 'Body2' },
        },
      ],
      nextCursor: null,
    }),
    markRead: (...args: unknown[]) => mockMarkRead(...args),
  },
}));

function notifMinimal(): any {
  return {
    request: { content: { data: {} }, identifier: 'x', trigger: null },
    date: 0,
  };
}

const copy = {
  fallbackTitle: 'FB',
  fallbackDescription: 'FD',
  loadingTitle: 'LT',
  loadingDescription: 'LD',
  primaryGoToFeed: 'GoFeed',
  secondaryLabel: 'Close',
};

function wrapper({ children }: { children: React.ReactNode }) {
  const qc = createAppQueryClient();
  const eventBus = new EventBus();
  return (
    <QueryClientProvider client={qc}>
      <AppCoreProvider eventBus={eventBus}>
        <LinguiProvider>{children}</LinguiProvider>
      </AppCoreProvider>
    </QueryClientProvider>
  );
}

describe('useHomeNotificationPushPrompt', () => {
  beforeEach(() => {
    __resetPushNotificationStagingStorageForTests();
    mockAuthState.isSignedIn = true;
    jest.clearAllMocks();
    mockMarkRead.mockResolvedValue({ success: true, unreadCount: 0 });
  });

  it('shows modal and merges title from feed when promptPending (TC-D2 path)', async () => {
    recordPushStagingFromDelivery({
      meta: { type: 'notification', chatId: PUSH_NON_CHAT_CHAT_ID, eventId: 'n1' },
      notification: notifMinimal(),
      isSignedIn: true,
    });

    const onNavigateToNotifications = jest.fn();
    const { result } = renderHook(
      () => useHomeNotificationPushPrompt({ copy, onNavigateToNotifications }),
      { wrapper }
    );

    await waitFor(() => {
      expect(result.current.modalVisible).toBe(true);
    });

    await waitFor(() => {
      expect(result.current.modalTitle).toBe('Feed T');
    });
    expect(result.current.modalBody).toContain('Feed M');
  });

  it('does not show modal when signed out (TC-D1)', () => {
    mockAuthState.isSignedIn = false;
    recordPushStagingFromDelivery({
      meta: { type: 'notification', chatId: PUSH_NON_CHAT_CHAT_ID, eventId: 'n1' },
      notification: notifMinimal(),
      isSignedIn: false,
    });

    const onNavigateToNotifications = jest.fn();
    const { result } = renderHook(
      () => useHomeNotificationPushPrompt({ copy, onNavigateToNotifications }),
      { wrapper }
    );

    expect(result.current.modalVisible).toBe(false);
  });

  it('primary on single item triggers markRead and navigates to Notifications', async () => {
    recordPushStagingFromDelivery({
      meta: { type: 'notification', chatId: PUSH_NON_CHAT_CHAT_ID, eventId: 'n1' },
      notification: notifMinimal(),
      isSignedIn: true,
    });

    const onNavigateToNotifications = jest.fn();
    const { result } = renderHook(
      () => useHomeNotificationPushPrompt({ copy, onNavigateToNotifications }),
      { wrapper }
    );

    await waitFor(() => {
      expect(result.current.modalVisible).toBe(true);
    });

    await act(async () => {
      result.current.onPrimaryPress();
    });

    await waitFor(() => {
      expect(onNavigateToNotifications).toHaveBeenCalled();
    });

    expect(mockMarkRead).toHaveBeenCalledWith('n1');
  });

  it('queue pager switches preview without markRead (E2 peek)', async () => {
    recordPushStagingFromDelivery({
      meta: { type: 'notification', chatId: PUSH_NON_CHAT_CHAT_ID, eventId: 'n1' },
      notification: notifMinimal(),
      isSignedIn: true,
    });
    recordPushStagingFromDelivery({
      meta: { type: 'notification', chatId: PUSH_NON_CHAT_CHAT_ID, eventId: 'n2' },
      notification: notifMinimal(),
      isSignedIn: true,
    });

    const onNavigateToNotifications = jest.fn();
    const { result } = renderHook(
      () => useHomeNotificationPushPrompt({ copy, onNavigateToNotifications }),
      { wrapper }
    );

    await waitFor(() => {
      expect(result.current.modalVisible).toBe(true);
    });
    expect(result.current.queueTotal).toBe(2);
    await waitFor(() => {
      // После подстановки из feed: n2 → Second (новее в начале очереди).
      expect(result.current.modalTitle).toBe('Second');
    });

    await act(async () => {
      result.current.onQueueNext();
    });

    expect(mockMarkRead).not.toHaveBeenCalled();
    await waitFor(() => {
      expect(result.current.modalTitle).toBe('Feed T');
    });
    expect(result.current.queueCurrent).toBe(2);
  });

  it('carousel (E2): two items — first primary does not navigate; second navigates', async () => {
    recordPushStagingFromDelivery({
      meta: { type: 'notification', chatId: PUSH_NON_CHAT_CHAT_ID, eventId: 'n1' },
      notification: notifMinimal(),
      isSignedIn: true,
    });
    recordPushStagingFromDelivery({
      meta: { type: 'notification', chatId: PUSH_NON_CHAT_CHAT_ID, eventId: 'n2' },
      notification: notifMinimal(),
      isSignedIn: true,
    });

    const onNavigateToNotifications = jest.fn();
    const { result } = renderHook(
      () => useHomeNotificationPushPrompt({ copy, onNavigateToNotifications }),
      { wrapper }
    );

    await waitFor(() => {
      expect(result.current.modalVisible).toBe(true);
    });
    expect(result.current.primaryLabel).toBe('GoFeed');

    await act(async () => {
      result.current.onPrimaryPress();
    });

    await waitFor(() => {
      expect(mockMarkRead).toHaveBeenCalledWith('n2');
    });
    expect(onNavigateToNotifications).not.toHaveBeenCalled();

    await waitFor(() => {
      expect(result.current.modalTitle).toBe('Feed T');
    });

    await act(async () => {
      result.current.onPrimaryPress();
    });

    await waitFor(() => {
      expect(onNavigateToNotifications).toHaveBeenCalled();
    });
    expect(mockMarkRead).toHaveBeenCalledWith('n1');
  });

  it('404 on markRead removes id without navigating when more remain (EC-07)', async () => {
    recordPushStagingFromDelivery({
      meta: { type: 'notification', chatId: PUSH_NON_CHAT_CHAT_ID, eventId: 'n1' },
      notification: notifMinimal(),
      isSignedIn: true,
    });
    recordPushStagingFromDelivery({
      meta: { type: 'notification', chatId: PUSH_NON_CHAT_CHAT_ID, eventId: 'gone' },
      notification: notifMinimal(),
      isSignedIn: true,
    });

    const err404 = new AxiosError('gone', '404', undefined, undefined, {
      status: 404,
      statusText: 'Not Found',
      data: {},
      headers: {},
      config: {} as any,
    });

    mockMarkRead.mockImplementation((id: string) => {
      if (id === 'gone') return Promise.reject(err404);
      return Promise.resolve({ success: true, unreadCount: 0 });
    });

    const onNavigateToNotifications = jest.fn();
    const { result } = renderHook(
      () => useHomeNotificationPushPrompt({ copy, onNavigateToNotifications }),
      { wrapper }
    );

    await waitFor(() => {
      expect(result.current.modalVisible).toBe(true);
    });

    await act(async () => {
      result.current.onPrimaryPress();
    });

    await waitFor(() => {
      expect(mockMarkRead).toHaveBeenCalledWith('gone');
    });
    expect(onNavigateToNotifications).not.toHaveBeenCalled();

    await waitFor(() => {
      expect(result.current.modalTitle).toBe('Feed T');
    });
  });
});

