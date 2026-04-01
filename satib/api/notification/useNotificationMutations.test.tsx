/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { act, renderHook } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import {
  useDismissNotificationMutation,
  useMarkNotificationReadMutation,
  useReadAllNotificationsMutation,
} from './useNotificationMutations';
import { notificationFeedQueryKey } from './useNotificationFeedQuery';
import { notificationUnreadCountQueryKey } from './useNotificationUnreadCountQuery';

const mockMarkRead = jest.fn();
const mockDismiss = jest.fn();
const mockReadAll = jest.fn();

jest.mock('./notificationApi', () => ({
  notificationApi: {
    markRead: (...args: any[]) => mockMarkRead(...args),
    dismiss: (...args: any[]) => mockDismiss(...args),
    readAll: (...args: any[]) => mockReadAll(...args),
  },
}));

function createWrapper(qc: QueryClient) {
  return function Wrapper({ children }: { children: React.ReactNode }) {
    return <QueryClientProvider client={qc}>{children}</QueryClientProvider>;
  };
}

async function flushQueryNotifications() {
  await act(async () => {});
}

describe('api/notification/useNotificationMutations', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('markRead: updates unreadCount cache and invalidates feed key (deps undefined)', async () => {
    const qc = new QueryClient({
      defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
    });
    const invalidateSpy = jest.spyOn(qc, 'invalidateQueries');

    mockMarkRead.mockResolvedValue({ success: true, unreadCount: 7 });

    const { result } = renderHook(() => useMarkNotificationReadMutation(), {
      wrapper: createWrapper(qc),
    });

    await act(async () => {
      await result.current.mutateAsync('n1');
    });
    await flushQueryNotifications();

    expect(mockMarkRead).toHaveBeenCalledWith('n1');
    expect(qc.getQueryData(notificationUnreadCountQueryKey())).toEqual({ count: 7 });

    expect(invalidateSpy).toHaveBeenCalledWith({
      queryKey: notificationFeedQueryKey({ onlyUnread: undefined, limit: undefined }),
    });
  });

  it('dismiss: uses deps in feed key invalidation', async () => {
    const qc = new QueryClient({
      defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
    });
    const invalidateSpy = jest.spyOn(qc, 'invalidateQueries');

    mockDismiss.mockResolvedValue({ success: true, unreadCount: 0 });

    const deps = { onlyUnread: true, limit: 50 };
    const { result } = renderHook(() => useDismissNotificationMutation(deps), {
      wrapper: createWrapper(qc),
    });

    await act(async () => {
      await result.current.mutateAsync('n2');
    });
    await flushQueryNotifications();

    expect(mockDismiss).toHaveBeenCalledWith('n2');
    expect(qc.getQueryData(notificationUnreadCountQueryKey())).toEqual({ count: 0 });

    expect(invalidateSpy).toHaveBeenCalledWith({
      queryKey: notificationFeedQueryKey({ onlyUnread: true, limit: 50 }),
    });
  });

  it('readAll: updates unreadCount cache and invalidates feed key', async () => {
    const qc = new QueryClient({
      defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
    });
    const invalidateSpy = jest.spyOn(qc, 'invalidateQueries');

    mockReadAll.mockResolvedValue({ success: true, unreadCount: 0 });

    const { result } = renderHook(() => useReadAllNotificationsMutation({ onlyUnread: false, limit: 20 }), {
      wrapper: createWrapper(qc),
    });

    await act(async () => {
      await result.current.mutateAsync();
    });
    await flushQueryNotifications();

    expect(mockReadAll).toHaveBeenCalledTimes(1);
    expect(qc.getQueryData(notificationUnreadCountQueryKey())).toEqual({ count: 0 });

    expect(invalidateSpy).toHaveBeenCalledWith({
      queryKey: notificationFeedQueryKey({ onlyUnread: false, limit: 20 }),
    });
  });

  it('does not touch cache when API rejects', async () => {
    const qc = new QueryClient({
      defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
    });
    const invalidateSpy = jest.spyOn(qc, 'invalidateQueries');

    qc.setQueryData(notificationUnreadCountQueryKey(), { count: 123 });

    mockMarkRead.mockRejectedValue(new Error('network'));

    const { result } = renderHook(() => useMarkNotificationReadMutation(), {
      wrapper: createWrapper(qc),
    });

    await act(async () => {
      await expect(result.current.mutateAsync('n3')).rejects.toThrow('network');
    });
    await flushQueryNotifications();

    expect(qc.getQueryData(notificationUnreadCountQueryKey())).toEqual({ count: 123 });
    expect(invalidateSpy).not.toHaveBeenCalled();
  });
});

