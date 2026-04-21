/// <reference types="jest" />

import React from 'react';
import { act, renderHook, waitFor } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import type { ChatListItemDto } from '@/api/chats';
import { usersApi } from '@/api/users';
import { APP_ROUTER } from '@/constants/ROUTER';
import type { ChatStackParamList } from '@/navigation/types';

import { useChatsController } from '../useChatsController';
import type { ChatsCopy } from '../useChatsCopy';

const UUID_A = 'aaaaaaaa-bbbb-4aaa-8aaa-aaaaaaaaaaaa';

const mockNavigate = jest.fn();
const mockCanGoBack = jest.fn();
const mockGoBack = jest.fn();
const mockParentNavigate = jest.fn();

const navigation = {
  navigate: mockNavigate,
  canGoBack: mockCanGoBack,
  goBack: mockGoBack,
  getParent: () => ({ navigate: mockParentNavigate }),
} as any as import('@react-navigation/native-stack').NativeStackNavigationProp<ChatStackParamList>;

const mockGetChats = jest.fn<Promise<ChatListItemDto[]>, [any]>();
const mockNavigateToNotificationsFromChatStack = jest.fn();
let mockIsSignedIn = true;

jest.mock('@/api/chats', () => {
  const actual = jest.requireActual('@/api/chats');
  return {
    ...actual,
    chatsApi: { ...actual.chatsApi, getChats: (params?: unknown) => mockGetChats(params) },
  };
});

jest.mock('@/api/chats/chatsRealtime', () => ({
  startChatsRealtime: () => () => undefined,
}));

jest.mock('@/api/notification', () => ({
  useNotificationUnreadCountQuery: () => ({ data: { count: 0 } }),
}));

jest.mock('@/navigation/auth/AuthContext', () => ({
  useAuth: () => ({
    isSignedIn: mockIsSignedIn,
    isAuthResolved: true,
    signIn: jest.fn(),
    signOut: jest.fn(),
  }),
}));

jest.mock('@/navigation/navigate/navigateToNotificationsFromChatStack', () => ({
  navigateToNotificationsFromChatStack: (...args: unknown[]) =>
    mockNavigateToNotificationsFromChatStack(...args),
}));

const copy: ChatsCopy = {
  title: 'T',
  notificationsAccessibilityLabel: 'Bell',
  supportTitle: 'S',
  supportSubtitle: 'SS',
  emptyState: { title: 'E1', subtitle: 'E2' },
  filter: {
    modalTitle: 'FM',
    closeLabel: 'Close',
    all: 'All',
    unread: 'Unread',
    important: 'Important',
    archived: 'Archived',
  },
  search: {
    modalTitle: 'SM',
    closeLabel: 'Close',
    submitLabel: 'Open',
    clear: 'Clear',
    errorLoadChats: 'Err',
  },
  titleLabels: { fallbackUser: 'User', fallbackChat: 'Chat' },
  vmLabels: { fallbackChat: 'Chat', fallbackAdTitle: 'AdNA' },
};

function wrapper({ children }: { children: React.ReactNode }) {
  const qc = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });
  return <QueryClientProvider client={qc}>{children}</QueryClientProvider>;
}

describe('useChatsController', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockIsSignedIn = true;
    jest.spyOn(usersApi, 'getUserById').mockImplementation(async (id: string) => ({
      id,
      phone: '+998',
      role: 'user',
      lang: 'ru',
      name: id === UUID_A ? 'Алиса' : 'Боб',
      surname: '',
    }));
    mockGetChats.mockResolvedValue([
      {
        id: '1',
        chatId: '1',
        companionId: UUID_A,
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
    ]);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('refetches chats when filter changes', async () => {
    const { result } = renderHook(
      () => useChatsController({ navigation, copy, screenBg: '#fff' }),
      { wrapper }
    );

    await waitFor(() => expect(mockGetChats).toHaveBeenCalled());

    act(() => {
      result.current.filterModal.onChangeSelection(['unread']);
    });

    await waitFor(() =>
      expect(mockGetChats).toHaveBeenCalledWith(expect.objectContaining({ filter: 'unread' }))
    );
  });

  it('refetches chats when search query changes', async () => {
    const { result } = renderHook(
      () => useChatsController({ navigation, copy, screenBg: '#fff' }),
      { wrapper }
    );

    await waitFor(() => expect(mockGetChats).toHaveBeenCalled());

    act(() => {
      result.current.searchModal.onSearchChange('room');
    });

    await waitFor(() =>
      expect(mockGetChats).toHaveBeenCalledWith(expect.objectContaining({ search: 'room' }))
    );
  });

  it('navigates to ChatDialog when row pressed', async () => {
    const { result } = renderHook(
      () => useChatsController({ navigation, copy, screenBg: '#fff' }),
      { wrapper }
    );

    await waitFor(() => expect(result.current.viewProps.chats.length).toBeGreaterThan(0));

    act(() => {
      result.current.viewProps.onPressChat(result.current.viewProps.chats[0]!);
    });

    expect(mockNavigate).toHaveBeenCalledWith(
      APP_ROUTER.ChatDialog,
      expect.objectContaining({ chatId: '1' })
    );
  });

  it('passes auth state to notifications helper from chats header', async () => {
    mockIsSignedIn = false;
    const { result } = renderHook(
      () => useChatsController({ navigation, copy, screenBg: '#fff' }),
      { wrapper }
    );

    await waitFor(() => expect(result.current.viewProps).toBeDefined());

    act(() => {
      result.current.viewProps.onPressNotifications();
    });

    expect(mockNavigateToNotificationsFromChatStack).toHaveBeenCalledWith(navigation, {
      isSignedIn: false,
    });
  });
});

