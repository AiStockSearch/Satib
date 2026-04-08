/* eslint-disable lingui/no-unlocalized-strings */
import { act, renderHook } from '@testing-library/react-native';

import type { AdvertisementItemModel } from '@/types/advertisementScreen.types';
import { useAdvertisementListPagination } from '../useAdvertisementListPagination';

function buildCatalog(size: number): AdvertisementItemModel[] {
  return Array.from({ length: size }).map((_, idx) => ({
    id: `ad-${idx + 1}`,
    title: `Ad ${idx + 1}`,
    priceText: '100',
    locationText: 'Tashkent',
    createdAt: new Date(Date.UTC(2026, 2, 1, 12, 0, 0) + idx * 3600_000).toISOString(),
    score: idx,
    hasPhoto: idx % 2 === 0,
    status: 'active',
    statusText: 'Active',
    counts: { views: idx, likes: idx, calls: idx, messages: idx },
  }));
}

describe('useAdvertisementListPagination', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it('returns first page and hasMore for long catalog', () => {
    const { result } = renderHook(() =>
      useAdvertisementListPagination({
        fullCatalog: buildCatalog(25),
        selectedSortKey: 'new',
      })
    );

    expect(result.current.items).toHaveLength(10);
    expect(result.current.listHasMore).toBe(true);
  });

  it('appends next page on load more', () => {
    const appendItems = jest.fn();
    const { result } = renderHook(() =>
      useAdvertisementListPagination({
        fullCatalog: buildCatalog(25),
        selectedSortKey: 'new',
      })
    );
    result.current.listRef.current = {
      appendItems,
      cancelLoadMore: jest.fn(),
      getFlatList: jest.fn(() => null),
    };

    act(() => {
      result.current.onListLoadMore();
      jest.advanceTimersByTime(400);
    });

    expect(appendItems).toHaveBeenCalledTimes(1);
    expect(appendItems.mock.calls[0][0]).toHaveLength(10);
  });

  it('cancels load more when list is exhausted', () => {
    const cancelLoadMore = jest.fn();
    const { result } = renderHook(() =>
      useAdvertisementListPagination({
        fullCatalog: buildCatalog(10),
        selectedSortKey: 'new',
      })
    );
    result.current.listRef.current = {
      appendItems: jest.fn(),
      cancelLoadMore,
      getFlatList: jest.fn(() => null),
    };

    act(() => {
      result.current.onListLoadMore();
    });

    expect(cancelLoadMore).toHaveBeenCalledTimes(1);
    expect(result.current.listHasMore).toBe(false);
  });

  it('cleans up pending load-more timer on unmount', () => {
    const clearTimeoutSpy = jest.spyOn(globalThis, 'clearTimeout');
    const { result, unmount } = renderHook(() =>
      useAdvertisementListPagination({
        fullCatalog: buildCatalog(25),
        selectedSortKey: 'new',
      })
    );

    act(() => {
      result.current.onListLoadMore();
    });
    unmount();

    expect(clearTimeoutSpy).toHaveBeenCalled();
    clearTimeoutSpy.mockRestore();
  });
});
