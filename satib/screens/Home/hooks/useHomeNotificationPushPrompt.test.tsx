/// <reference types="jest" />

import React from 'react';
import { act, renderHook, waitFor } from '@testing-library/react-native';
import { QueryClientProvider } from '@tanstack/react-query';

import { createAppQueryClient } from '@/api/reactQuery/queryClient';
import { EventBus } from '@/core/events';
import { PUSH_NON_CHAT_CHAT_ID } from '@/core/notifications/pushNotificationConstants';
import {
  __resetPushNotificationStagingStorageForTests,
  recordPushStagingFromDelivery,
} from '@/core/notifications/pushNotificationStaging';
import { AppCoreProvider } from '@/core/react/AppCoreProvider';
import { LinguiProvider } from '@/i18n/LinguiProvider';

import { useHomeNotificationPushPrompt } from './useHomeNotificationPushPrompt';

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
      ],
      nextCursor: null,
    }),
    markRead: jest.fn().mockResolvedValue({ success: true, unreadCount: 0 }),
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
  primaryLabel: 'Go',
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
  });

  it('shows modal and merges title from feed when promptPending (TC-D2 path)', async () => {
    recordPushStagingFromDelivery({
      meta: { type: 'notification', chatId: PUSH_NON_CHAT_CHAT_ID, eventId: 'n1' },
      notification: notifMinimal(),
      isSignedIn: true,
    });

    const nav = { navigate: jest.fn() } as any;
    const { result } = renderHook(() => useHomeNotificationPushPrompt(nav, copy), { wrapper });

    await waitFor(() => {
      expect(result.current.modalVisible).toBe(true);
    });

    await waitFor(() => {
      expect(result.current.modalTitle).toBe('Feed T');
    });
    expect(result.current.modalDescription).toBe('Feed M');
  });

  it('does not show modal when signed out (TC-D1)', () => {
    mockAuthState.isSignedIn = false;
    recordPushStagingFromDelivery({
      meta: { type: 'notification', chatId: PUSH_NON_CHAT_CHAT_ID, eventId: 'n1' },
      notification: notifMinimal(),
      isSignedIn: false,
    });

    const nav = { navigate: jest.fn() } as any;
    const { result } = renderHook(() => useHomeNotificationPushPrompt(nav, copy), { wrapper });

    expect(result.current.modalVisible).toBe(false);
  });

  it('primary triggers markRead and navigates to Notifications', async () => {
    recordPushStagingFromDelivery({
      meta: { type: 'notification', chatId: PUSH_NON_CHAT_CHAT_ID, eventId: 'n1' },
      notification: notifMinimal(),
      isSignedIn: true,
    });

    const nav = { navigate: jest.fn() } as any;
    const { result } = renderHook(() => useHomeNotificationPushPrompt(nav, copy), { wrapper });

    await waitFor(() => {
      expect(result.current.modalVisible).toBe(true);
    });

    await act(async () => {
      result.current.onPrimaryPress();
    });

    expect(nav.navigate).toHaveBeenCalledWith('Notifications');

    const { notificationApi } = require('@/api/notification/notificationApi');
    expect(notificationApi.markRead).toHaveBeenCalledWith('n1');
  });
});
