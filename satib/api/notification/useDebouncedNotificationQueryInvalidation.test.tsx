/// <reference types="jest" />

import React from 'react';
import { act, render } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import {
  NOTIFICATION_QUERY_INVALIDATE_DEBOUNCE_MS,
  useDebouncedNotificationQueryInvalidation,
} from './useDebouncedNotificationQueryInvalidation';

let lastInvalidateListener: (() => void) | null = null;

jest.mock('@/core/react/AppCoreProvider', () => ({
  useEventBusListener: (event: string, handler: () => void) => {
    if (event === 'notifications:invalidate') {
      lastInvalidateListener = handler;
    }
  },
}));

function TestHost() {
  useDebouncedNotificationQueryInvalidation();
  return null;
}

describe('useDebouncedNotificationQueryInvalidation', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    lastInvalidateListener = null;
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('collapses multiple events into one flush after debounce', () => {
    const qc = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    const invalidateSpy = jest.spyOn(qc, 'invalidateQueries');

    render(
      <QueryClientProvider client={qc}>
        <TestHost />
      </QueryClientProvider>
    );

    expect(lastInvalidateListener).toBeTruthy();
    lastInvalidateListener?.();
    lastInvalidateListener?.();
    lastInvalidateListener?.();

    expect(invalidateSpy).not.toHaveBeenCalled();

    act(() => jest.advanceTimersByTime(NOTIFICATION_QUERY_INVALIDATE_DEBOUNCE_MS));

    expect(invalidateSpy).toHaveBeenCalledTimes(2);
    expect(invalidateSpy).toHaveBeenNthCalledWith(1, { queryKey: ['notification', 'feed'] });
    expect(invalidateSpy).toHaveBeenNthCalledWith(2, { queryKey: ['notification', 'unreadCount'] });
  });

  it('resets timer on each event', () => {
    const qc = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    const invalidateSpy = jest.spyOn(qc, 'invalidateQueries');

    render(
      <QueryClientProvider client={qc}>
        <TestHost />
      </QueryClientProvider>
    );

    lastInvalidateListener?.();
    act(() => jest.advanceTimersByTime(NOTIFICATION_QUERY_INVALIDATE_DEBOUNCE_MS - 1));
    lastInvalidateListener?.();
    act(() => jest.advanceTimersByTime(NOTIFICATION_QUERY_INVALIDATE_DEBOUNCE_MS - 1));
    expect(invalidateSpy).not.toHaveBeenCalled();
    act(() => jest.advanceTimersByTime(1));
    expect(invalidateSpy).toHaveBeenCalledTimes(2);
  });
});
