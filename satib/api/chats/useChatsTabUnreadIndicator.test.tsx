import React from 'react';
import { renderHook, waitFor } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { DETAILS_CHATS_LIST_QUERY_KEY } from './chatsQueryKeys';
import { useChatsTabUnreadIndicator } from './useChatsTabUnreadIndicator';

const mockGetChats = jest.fn();

jest.mock('./chatsApi', () => {
  const actual = jest.requireActual('./chatsApi');
  return {
    ...actual,
    chatsApi: {
      ...actual.chatsApi,
      getChats: (...args: unknown[]) => mockGetChats(...args),
    },
  };
});

function wrapper(qc: QueryClient) {
  return function W({ children }: { children: React.ReactNode }) {
    return <QueryClientProvider client={qc}>{children}</QueryClientProvider>;
  };
}

describe('useChatsTabUnreadIndicator', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('returns false when disabled (no fetch)', () => {
    const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const { result } = renderHook(() => useChatsTabUnreadIndicator(false), {
      wrapper: wrapper(qc),
    });
    expect(result.current).toBe(false);
    expect(mockGetChats).not.toHaveBeenCalled();
  });

  it('returns false when no chats', async () => {
    mockGetChats.mockResolvedValueOnce([]);
    const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const { result } = renderHook(() => useChatsTabUnreadIndicator(true), {
      wrapper: wrapper(qc),
    });
    await waitFor(() => {
      expect(mockGetChats).toHaveBeenCalledWith({ filter: 'all', search: '' });
    });
    expect(result.current).toBe(false);
  });

  it('returns true when some chat isUnread', async () => {
    mockGetChats.mockResolvedValueOnce([
      { id: 'a', isUnread: false },
      { id: 'b', isUnread: true },
    ]);
    const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const { result } = renderHook(() => useChatsTabUnreadIndicator(true), {
      wrapper: wrapper(qc),
    });
    await waitFor(() => {
      expect(result.current).toBe(true);
    });
    expect(qc.getQueryData(DETAILS_CHATS_LIST_QUERY_KEY)).toEqual([
      { id: 'a', isUnread: false },
      { id: 'b', isUnread: true },
    ]);
  });

  it('returns false when all read', async () => {
    mockGetChats.mockResolvedValueOnce([{ id: 'a', isUnread: false }]);
    const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const { result } = renderHook(() => useChatsTabUnreadIndicator(true), {
      wrapper: wrapper(qc),
    });
    await waitFor(() => {
      expect(result.current).toBe(false);
    });
  });
});
