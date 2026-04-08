import React from 'react';
import { renderHook, waitFor } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import type { ChatListItemDto, MessageDto } from '@/api/chats';

import { useDetailsExistingChatForAd } from '../useDetailsExistingChatForAd';

jest.mock('@react-navigation/native', () => {
  const React = require('react');
  const actual = jest.requireActual('@react-navigation/native');
  return {
    ...actual,
    useFocusEffect: (cb: () => void | (() => void)) => {
      React.useEffect(() => {
        const cleanup = cb();
        return typeof cleanup === 'function' ? cleanup : undefined;
      }, [cb]);
    },
  };
});

const mockUseAuth = jest.fn();
jest.mock('@/navigation/auth/AuthContext', () => ({
  useAuth: () => mockUseAuth(),
}));

const mockGetChats = jest.fn();
const mockGetMessages = jest.fn();

jest.mock('@/api/chats/chatsApi', () => {
  const actual = jest.requireActual('@/api/chats/chatsApi');
  return {
    ...actual,
    chatsApi: {
      ...actual.chatsApi,
      getChats: (...args: unknown[]) => mockGetChats(...args),
      getMessages: (...args: unknown[]) => mockGetMessages(...args),
    },
  };
});

function authSignedIn() {
  mockUseAuth.mockReturnValue({
    isSignedIn: true,
    isAuthResolved: true,
    signIn: jest.fn(),
    signOut: jest.fn(),
  });
}

function authSignedOut() {
  mockUseAuth.mockReturnValue({
    isSignedIn: false,
    isAuthResolved: true,
    signIn: jest.fn(),
    signOut: jest.fn(),
  });
}

function listRowForAd(adId: string, chatId: string, overrides: Partial<ChatListItemDto> = {}): ChatListItemDto {
  return {
    id: chatId,
    chatId,
    companionId: 'companion-1',
    isSeller: false,
    pinnedAt: null,
    isArchived: false,
    important: false,
    manualUnread: false,
    lastReadAt: null,
    lastActivityAt: '2024-06-01T10:00:00.000Z',
    isUnread: false,
    lastMessageAt: '2024-06-01T10:05:00.000Z',
    lastMessagePreview: null,
    lastMessageSenderId: 'companion-1',
    ad: { id: adId, title: 'Ad', price: null },
    ...overrides,
  };
}

function wrapperForClient(qc: QueryClient) {
  return function W({ children }: { children: React.ReactNode }) {
    return <QueryClientProvider client={qc}>{children}</QueryClientProvider>;
  };
}

describe('useDetailsExistingChatForAd', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    authSignedOut();
  });

  it('does not fetch when signed out', () => {
    const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const { result } = renderHook(() => useDetailsExistingChatForAd('ad-1'), {
      wrapper: wrapperForClient(qc),
    });
    expect(mockGetChats).not.toHaveBeenCalled();
    expect(result.current.existingChatId).toBeNull();
    expect(result.current.previewLines).toEqual([]);
  });

  it('does not fetch when itemId is blank', () => {
    authSignedIn();
    const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const { result } = renderHook(() => useDetailsExistingChatForAd('   '), {
      wrapper: wrapperForClient(qc),
    });
    expect(mockGetChats).not.toHaveBeenCalled();
    expect(result.current.existingChatId).toBeNull();
  });

  it('returns null chat when no row matches ad id', async () => {
    authSignedIn();
    mockGetChats.mockResolvedValueOnce([listRowForAd('other-ad', 'chat-x')]);
    const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const { result } = renderHook(() => useDetailsExistingChatForAd('target-ad'), {
      wrapper: wrapperForClient(qc),
    });
    await waitFor(() => {
      expect(mockGetChats).toHaveBeenCalledWith({ filter: 'all' });
    });
    expect(result.current.existingChatId).toBeNull();
    expect(mockGetMessages).not.toHaveBeenCalled();
  });

  it('resolves chatId, loads messages preview, and maps viewerIsSeller', async () => {
    authSignedIn();
    mockGetChats.mockResolvedValueOnce([
      listRowForAd('  target-ad  ', 'chat-42', { isSeller: true, companionId: 'seller-9' }),
    ]);
    const msg: MessageDto = {
      id: 'm1',
      chatId: 'chat-42',
      senderId: 'buyer-me',
      content: 'Hello',
      createdAt: '2024-06-01T12:30:00.000Z',
    };
    mockGetMessages.mockResolvedValueOnce([msg]);
    const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const { result } = renderHook(() => useDetailsExistingChatForAd('target-ad'), {
      wrapper: wrapperForClient(qc),
    });
    await waitFor(() => {
      expect(result.current.existingChatId).toBe('chat-42');
    });
    expect(mockGetMessages).toHaveBeenCalledWith('chat-42', { limit: 8, order: 'desc' });
    expect(result.current.viewerIsSeller).toBe(true);
    await waitFor(() => {
      expect(result.current.previewLines.length).toBeGreaterThan(0);
    });
    expect(result.current.previewLines[0]?.text).toBe('Hello');
    expect(result.current.previewLines[0]?.isMine).toBe(true);
  });

  it('uses lastMessagePreview fallback when messages empty', async () => {
    authSignedIn();
    mockGetChats.mockResolvedValueOnce([
      listRowForAd('ad-fb', 'chat-fb', {
        lastMessagePreview: 'Last from list',
        lastMessageSenderId: 'companion-1',
      }),
    ]);
    mockGetMessages.mockResolvedValueOnce([]);
    const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const { result } = renderHook(() => useDetailsExistingChatForAd('ad-fb'), {
      wrapper: wrapperForClient(qc),
    });
    await waitFor(() => {
      expect(result.current.existingChatId).toBe('chat-fb');
    });
    await waitFor(() => {
      expect(result.current.previewLines.some((l) => l.text === 'Last from list')).toBe(true);
    });
  });
});

