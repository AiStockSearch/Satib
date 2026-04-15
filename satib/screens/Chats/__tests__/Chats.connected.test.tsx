/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { act, render, waitFor } from '@testing-library/react-native';
import { focusManager, QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import type { ChatListItemDto } from '@/api/chats';
import { usersApi } from '@/api/users';
import { APP_ROUTER } from '@/constants/ROUTER';

import { ChatsScreen } from '../Chats.connected';

const UUID_A = 'aaaaaaaa-bbbb-4aaa-8aaa-aaaaaaaaaaaa';
const UUID_B = 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb';

let capturedProps: any;

jest.mock('../Chats.screen', () => ({
  ChatsView: (props: any) => {
    capturedProps = props;
    return null;
  },
}));

jest.mock('@/wrapper/Modal', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    ModalWrapper: ({ visible, children }: { visible: boolean; children: React.ReactNode }) =>
      visible ? React.createElement(View, { testID: 'modal-wrapper-mock' }, children) : null,
  };
});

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
    chatsApi: { ...actual.chatsApi, getChats: (params?: unknown) => mockGetChats(params) },
  };
});

describe('Chats.connected', () => {
  beforeEach(() => {
    focusManager.setFocused(true);
    jest.clearAllMocks();
    capturedProps = undefined;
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
        ad: {
          id: 'listing-ad-1',
          title: 'Квартира в центре',
          price: null,
          imageUrl: 'https://example.com/ad-thumb.webp',
        },
      },
      {
        id: '2',
        chatId: '2',
        companionId: UUID_B,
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

  afterEach(() => {
    jest.restoreAllMocks();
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
      expect(capturedProps.emptyState.title).toBe('Сообщений пока нет');
      expect(capturedProps.emptyState.subtitle).toBe('Отправьте сообщение — и оно появится здесь');
      expect(capturedProps.chats).toHaveLength(2);
      expect(capturedProps.chats[0].title).toBe('Алиса');
      expect(capturedProps.chats[0].dialogHeaderTitle).toBe('Квартира в центре');
      expect(capturedProps.chats[0].listingId).toBe('listing-ad-1');
      expect(capturedProps.chats[0].productThumbUri).toBe('https://example.com/ad-thumb.webp');
      expect(capturedProps.chats[1].title).toBe('Боб');
      expect(capturedProps.chats[1].dialogHeaderTitle).toBe('Боб');
      expect(capturedProps.chats[1].listingId).toBeUndefined();
      expect(capturedProps.chats[1].productThumbUri).toBeUndefined();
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

  it('shows load error in search modal when getChats fails (RFC test matrix)', async () => {
    mockGetChats.mockRejectedValue(new Error('network'));
    mockCanGoBack.mockReturnValue(true);

    const qc = new QueryClient({
      defaultOptions: {
        queries: {
          retry: false,
          refetchOnMount: false,
          refetchOnWindowFocus: false,
          refetchOnReconnect: false,
        },
        mutations: { retry: false },
      },
    });
    const { getByText } = render(
      <QueryClientProvider client={qc}>
        <LinguiProvider>
          <ChatsScreen />
        </LinguiProvider>
      </QueryClientProvider>
    );

    await waitFor(() => expect(capturedProps?.onPressSearch).toBeTruthy());
    act(() => {
      capturedProps.onPressSearch();
    });

    await waitFor(
      () => {
        expect(getByText('Не удалось загрузить чаты')).toBeTruthy();
      },
      { timeout: 5000 }
    );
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

  it('navigates to Help when support card pressed', async () => {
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

    await waitFor(() => expect(capturedProps?.onPressSupport).toBeTruthy());
    capturedProps.onPressSupport();
    expect(mockNavigate).toHaveBeenCalledWith(APP_ROUTER.Help);
  });
});

