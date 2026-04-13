import React from 'react';
import { act, renderHook } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { EventBus } from '@/core/events';
import { FavoriteRemoteSyncProvider } from '@/core/favorites/FavoriteRemoteSyncContext';
import { AppCoreProvider } from '@/core/react/AppCoreProvider';
import { FamousProvider, useFamous } from '@/core/react/contexts/FamousContext';

import { useFavoriteCommands } from './useFavoriteCommands';

const mockAdd = jest.fn();
const mockRemove = jest.fn();
const mockCheck = jest.fn();

jest.mock('@/api/ads', () => ({
  favoritesApi: {
    add: (...args: unknown[]) => mockAdd(...args),
    remove: (...args: unknown[]) => mockRemove(...args),
    check: (...args: unknown[]) => mockCheck(...args),
    bulkCheck: jest.fn().mockResolvedValue({ favorites: [] }),
    listFavorites: jest.fn().mockResolvedValue([]),
  },
}));

function createWrapper(qc: QueryClient) {
  const eventBus = new EventBus();
  return function W({ children }: { children: React.ReactNode }) {
    return (
      <QueryClientProvider client={qc}>
        <AppCoreProvider eventBus={eventBus}>
          <FamousProvider>
            <FavoriteRemoteSyncProvider>{children}</FavoriteRemoteSyncProvider>
          </FamousProvider>
        </AppCoreProvider>
      </QueryClientProvider>
    );
  };
}

describe('useFavoriteCommands', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.useFakeTimers();
    mockAdd.mockResolvedValue({} as never);
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('toggleFavoriteFromListingCard: pin, merge и enqueue → add на сервере', async () => {
    const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const wrapper = createWrapper(qc);

    const { result } = renderHook(
      () => {
        const cmds = useFavoriteCommands();
        const { state } = useFamous();
        return { cmds, paymosIds: state.paymos.map((p) => p.id) };
      },
      { wrapper }
    );

    act(() => {
      result.current.cmds.toggleFavoriteFromListingCard({ id: 'ad-1', title: 'One' });
    });

    expect(result.current.paymosIds).toContain('ad-1');

    await act(async () => {
      jest.advanceTimersByTime(500);
      await Promise.resolve();
    });

    expect(mockAdd).toHaveBeenCalledWith('ad-1');
  });

  it('togglePinnedWithRemoteSync: только toggle + enqueue', async () => {
    const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const wrapper = createWrapper(qc);

    const { result } = renderHook(
      () => {
        const cmds = useFavoriteCommands();
        const { state } = useFamous();
        return { cmds, pinned: state.pinnedPaymosIds };
      },
      { wrapper }
    );

    act(() => {
      result.current.cmds.togglePinnedWithRemoteSync('ad-2');
    });
    expect(result.current.pinned).toContain('ad-2');

    await act(async () => {
      jest.advanceTimersByTime(500);
      await Promise.resolve();
    });

    expect(mockAdd).toHaveBeenCalledWith('ad-2');
  });

  it('toggleFavoriteFromHybridDetails: merge из снимка при pin + sync', async () => {
    const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const wrapper = createWrapper(qc);

    const { result } = renderHook(
      () => {
        const cmds = useFavoriteCommands();
        const { state } = useFamous();
        return { cmds, paymosIds: state.paymos.map((p) => p.id) };
      },
      { wrapper }
    );

    act(() => {
      result.current.cmds.toggleFavoriteFromHybridDetails('ad-h1', () => ({
        title: 'T',
        priceText: '100',
        imageUri: 'u',
        locationLine: 'loc',
      }));
    });

    expect(result.current.paymosIds).toContain('ad-h1');

    await act(async () => {
      jest.advanceTimersByTime(500);
      await Promise.resolve();
    });

    expect(mockAdd).toHaveBeenCalledWith('ad-h1');
  });

  it('toggleFavoriteFromHybridDetails: skipEnqueue не дергает API', async () => {
    const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const wrapper = createWrapper(qc);

    const { result } = renderHook(
      () => {
        const cmds = useFavoriteCommands();
        const { state } = useFamous();
        return { cmds, pinned: state.pinnedPaymosIds };
      },
      { wrapper }
    );

    act(() => {
      result.current.cmds.toggleFavoriteFromHybridDetails('ad-h2', undefined, { skipEnqueue: true });
    });

    expect(result.current.pinned).toContain('ad-h2');

    await act(async () => {
      jest.advanceTimersByTime(500);
      await Promise.resolve();
    });

    expect(mockAdd).not.toHaveBeenCalled();
  });
});
