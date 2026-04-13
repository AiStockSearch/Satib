import React from 'react';
import { act, renderHook, waitFor } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { EventBus } from '@/core/events';
import { FavoriteRemoteSyncProvider } from '@/core/favorites/FavoriteRemoteSyncContext';
import { AppCoreProvider } from '@/core/react/AppCoreProvider';
import { FamousProvider, useFamous } from '@/core/react/contexts/FamousContext';

import { useHybridFavorite } from '../useHybridFavorite';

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

describe('useHybridFavorite', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('toggles local famous state immediately and does not rollback on server error', async () => {
    const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const wrapper = createWrapper(qc);

    mockAdd.mockRejectedValueOnce(new Error('network'));
    mockCheck.mockRejectedValueOnce(new Error('check-fail'));

    const { result } = renderHook(
      () => {
        const favorite = useHybridFavorite({
          queryClient: qc,
          itemId: 'ad-1',
          serverIsFavorite: false,
          onFavoriteToggleError: () => undefined,
        });
        const { state } = useFamous();
        return { favorite, pinned: state.pinnedPaymosIds };
      },
      { wrapper }
    );

    expect(result.current.favorite.isFavorite).toBe(false);
    expect(result.current.pinned).toEqual([]);

    act(() => {
      result.current.favorite.onPressFavorite();
    });

    expect(result.current.pinned).toContain('ad-1');
    expect(result.current.favorite.isFavorite).toBe(true);

    await act(async () => {
      jest.advanceTimersByTime(500);
      await Promise.resolve();
    });

    expect(mockAdd).toHaveBeenCalledWith('ad-1');
  });

  it('can run in local-only mode without calling server', async () => {
    jest.useRealTimers();
    const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const wrapper = createWrapper(qc);

    const { result } = renderHook(
      () => {
        const favorite = useHybridFavorite({
          queryClient: qc,
          itemId: 'ad-2',
          serverIsFavorite: false,
          enableServerSync: false,
        });
        const { state } = useFamous();
        return { favorite, pinned: state.pinnedPaymosIds };
      },
      { wrapper }
    );

    act(() => {
      result.current.favorite.onPressFavorite();
    });

    await waitFor(() => {
      expect(result.current.pinned).toContain('ad-2');
    });
    expect(mockAdd).not.toHaveBeenCalled();
    expect(mockRemove).not.toHaveBeenCalled();
  });
});
