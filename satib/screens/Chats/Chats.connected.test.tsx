/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { render, waitFor } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import type { ChatListItemDto } from '@/api/chats';
import { APP_ROUTER } from '@/constants/ROUTER';

import { ChatsScreen } from './Chats.connected';

let capturedProps: any;

jest.mock('./Chats.screen', () => ({
  ChatsView: (props: any) => {
    capturedProps = props;
    return null;
  },
}));

const mockCanGoBack = jest.fn();
const mockGoBack = jest.fn();
const mockNavigate = jest.fn();
const mockParentNavigate = jest.fn();

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    canGoBack: mockCanGoBack,
    goBack: mockGoBack,
    navigate: mockNavigate,
    getParent: () => ({ navigate: mockParentNavigate }),
  }),
}));

jest.mock('@/api/notification', () => ({
  useNotificationUnreadCountQuery: () => ({ data: { count: 2 } }),
}));

jest.mock('@/components/useColorScheme', () => ({
  useColorScheme: () => 'light',
}));

const mockGetChats = jest.fn<Promise<ChatListItemDto[]>, [any]>();
jest.mock('@/api/chats', () => {
  const actual = jest.requireActual('@/api/chats');
  return {
    ...actual,
    chatsApi: { ...actual.chatsApi, getChats: (...args: any[]) => mockGetChats(...args) },
  };
});

describe('Chats.connected', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    capturedProps = undefined;
    mockGetChats.mockResolvedValue([
      {
        id: '1',
        chatId: '1',
        companionId: 'Alex',
        isSeller: false,
        pinnedAt: null,
        isArchived: false,
        important: false,
        manualUnread: false,
        lastReadAt: null,
        lastActivityAt: '2026-03-31T00:00:00.000Z',
        isUnread: true,
        lastMessageAt: '2026-03-31T00:00:00.000Z',
        lastMessagePreview: 'hi',
        lastMessageSenderId: 'u2',
        ad: null,
      },
      {
        id: '2',
        chatId: '2',
        companionId: 'Bob',
        isSeller: false,
        pinnedAt: null,
        isArchived: false,
        important: false,
        manualUnread: false,
        lastReadAt: null,
        lastActivityAt: '2026-03-31T00:00:00.000Z',
        isUnread: false,
        lastMessageAt: null,
        lastMessagePreview: null,
        lastMessageSenderId: null,
        ad: null,
      },
    ]);
  });

  it('passes localized title and list data', () => {
    mockCanGoBack.mockReturnValue(true);

    const qc = new QueryClient({
      defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
    });
    render(
      <QueryClientProvider client={qc}>
        <LinguiProvider>
          <ChatsScreen />
        </LinguiProvider>
      </QueryClientProvider>
    );

    return waitFor(() => {
      expect(capturedProps.title).toBe('Мои сообщения');
      expect(capturedProps.filterLabel).toBe('Все сообщения');
      expect(capturedProps.chats).toHaveLength(2);
      expect(capturedProps.notificationUnreadCount).toBe(2);
      expect(capturedProps.notificationsAccessibilityLabel).toBe('Уведомления');
    });
  });

  it('goBack when canGoBack=true', async () => {
    mockCanGoBack.mockReturnValue(true);

    const qc = new QueryClient({
      defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
    });
    render(
      <QueryClientProvider client={qc}>
        <LinguiProvider>
          <ChatsScreen />
        </LinguiProvider>
      </QueryClientProvider>
    );

    await waitFor(() => expect(capturedProps).toBeTruthy());
    capturedProps.onPressBack();
    expect(mockGoBack).toHaveBeenCalledTimes(1);
  });

  it('navigates to Notifications via parent stack when bell pressed', async () => {
    mockCanGoBack.mockReturnValue(true);

    const qc = new QueryClient({
      defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
    });
    render(
      <QueryClientProvider client={qc}>
        <LinguiProvider>
          <ChatsScreen />
        </LinguiProvider>
      </QueryClientProvider>
    );

    await waitFor(() => expect(capturedProps?.onPressNotifications).toBeTruthy());
    capturedProps.onPressNotifications();
    expect(mockParentNavigate).toHaveBeenCalledWith(APP_ROUTER.Notifications);
  });
});

