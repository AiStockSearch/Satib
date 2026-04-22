/* eslint-disable lingui/no-unlocalized-strings */
import { act, renderHook, waitFor } from '@testing-library/react-native';

import { adsApi } from '@/api/ads';
import type { AdListItemDto } from '@/api/ads/ads.types';

import { useDetailsMapListingsStream } from '../useDetailsMapListingsStream';

jest.mock('@/api/ads', () => ({
  adsApi: {
    searchAds: jest.fn(),
  },
}));

jest.mock('@/core/logger', () => ({
  uiLogInfo: jest.fn(),
  uiLogWarn: jest.fn(),
}));

const mockSearchAds = adsApi.searchAds as unknown as jest.Mock;

function adWithCoords(
  id: string,
  lat: number,
  lng: number,
  overrides: Partial<AdListItemDto> = {}
): AdListItemDto {
  return {
    id,
    title: `Title ${id}`,
    status: 'ACTIVE',
    paidStatus: [],
    previewUrl: null,
    views: 0,
    price: 1000,
    currency: 'UZS',
    createdAt: new Date().toISOString(),
    photos: [],
    locationSnapshot: {
      latitude: lat,
      longitude: lng,
      addressLabel: 'Addr',
    },
    ...overrides,
  };
}

describe('useDetailsMapListingsStream', () => {
  beforeEach(() => {
    mockSearchAds.mockReset();
  });

  it('does not request ads when not in stream mode', async () => {
    const { result } = renderHook(() =>
      useDetailsMapListingsStream({})
    );
    expect(result.current.streamMode).toBe(false);
    expect(result.current.markers).toEqual([]);
    expect(result.current.isInitLoading).toBe(false);
    await act(async () => {
      await Promise.resolve();
    });
    expect(mockSearchAds).not.toHaveBeenCalled();
  });

  it('maps responses to markers, auto-selects first id, and uses base coords for selected stacked marker', async () => {
    mockSearchAds.mockResolvedValueOnce({
      data: [adWithCoords('first', 55.0, 37.0), adWithCoords('second', 55.0, 37.0)],
      hasMore: false,
      nextCursor: null,
    });

    const { result } = renderHook(() =>
      useDetailsMapListingsStream({
        source: 'search',
        query: {
          query: 'flat',
          categoryId: 'cat-1',
          sortBy: 'views:desc',
        } as any,
      })
    );

    await waitFor(() => expect(result.current.isInitLoading).toBe(false));

    expect(result.current.error).toBeNull();
    expect(result.current.streamItems).toHaveLength(2);
    expect(result.current.markers).toHaveLength(2);
    expect(result.current.selectedId).toBe('first');
    expect(result.current.currentItemId).toBe('first');
    expect(result.current.currentItem?.id).toBe('first');
    expect(result.current.canGoPrev).toBe(false);
    expect(result.current.canGoNext).toBe(true);

    const selected = result.current.markers.find((m) => m.id === 'first');
    const other = result.current.markers.find((m) => m.id === 'second');
    expect(selected?.displayLat).toBe(55.0);
    expect(selected?.displayLng).toBe(37.0);
    expect(other).toBeDefined();
    expect(
      other!.displayLat !== 55.0 || other!.displayLng !== 37.0
    ).toBe(true);
  });

  it('selects initialItemId when present in the stream', async () => {
    mockSearchAds.mockResolvedValueOnce({
      data: [adWithCoords('a', 1, 2), adWithCoords('b', 3, 4)],
      hasMore: false,
      nextCursor: null,
    });

    const { result } = renderHook(() =>
      useDetailsMapListingsStream({
        source: 'search',
        query: { query: 'q', sortBy: 'views:desc' } as any,
        initialItemId: 'b',
      })
    );

    await waitFor(() => expect(result.current.isInitLoading).toBe(false));

    expect(result.current.selectedId).toBe('b');
    const sel = result.current.markers.find((m) => m.id === 'b');
    expect(sel?.displayLat).toBe(3);
    expect(sel?.displayLng).toBe(4);
  });

  it('updates display coords when setSelectedId changes (selected stays on base for stack)', async () => {
    mockSearchAds.mockResolvedValueOnce({
      data: [adWithCoords('x', 10, 20), adWithCoords('y', 10, 20)],
      hasMore: false,
      nextCursor: null,
    });

    const { result } = renderHook(() =>
      useDetailsMapListingsStream({
        source: 'search',
        query: { query: 'q', sortBy: 'views:desc' } as any,
      })
    );

    await waitFor(() => expect(result.current.isInitLoading).toBe(false));
    expect(result.current.selectedId).toBe('x');

    act(() => {
      result.current.setSelectedId('y');
    });

    const mY = result.current.markers.find((m) => m.id === 'y');
    const mX = result.current.markers.find((m) => m.id === 'x');
    expect(mY?.displayLat).toBe(10);
    expect(mY?.displayLng).toBe(20);
    expect(
      mX!.displayLat !== 10 || mX!.displayLng !== 20
    ).toBe(true);
  });

  it('ignores invalid selected id and keeps previous valid selection', async () => {
    mockSearchAds.mockResolvedValueOnce({
      data: [adWithCoords('x', 10, 20), adWithCoords('y', 11, 21)],
      hasMore: false,
      nextCursor: null,
    });

    const { result } = renderHook(() =>
      useDetailsMapListingsStream({
        source: 'search',
        query: { query: 'q', sortBy: 'views:desc' } as any,
      })
    );

    await waitFor(() => expect(result.current.isInitLoading).toBe(false));
    expect(result.current.selectedId).toBe('x');

    act(() => {
      result.current.setSelectedId('missing-id');
    });

    expect(result.current.selectedId).toBe('x');
    expect(result.current.currentItem?.id).toBe('x');
  });

  it('supports legacy goPrev/goNext navigation based on stream order', async () => {
    mockSearchAds.mockResolvedValueOnce({
      data: [adWithCoords('a', 1, 2), adWithCoords('b', 3, 4), adWithCoords('c', 5, 6)],
      hasMore: false,
      nextCursor: null,
    });

    const { result } = renderHook(() =>
      useDetailsMapListingsStream({
        source: 'search',
        query: { query: 'q', sortBy: 'views:desc' } as any,
      })
    );

    await waitFor(() => expect(result.current.isInitLoading).toBe(false));
    expect(result.current.selectedId).toBe('a');
    expect(result.current.canGoPrev).toBe(false);
    expect(result.current.canGoNext).toBe(true);

    act(() => {
      result.current.goNext();
    });
    expect(result.current.selectedId).toBe('b');
    expect(result.current.currentItem?.id).toBe('b');
    expect(result.current.canGoPrev).toBe(true);
    expect(result.current.canGoNext).toBe(true);

    act(() => {
      result.current.goNext();
    });
    expect(result.current.selectedId).toBe('c');
    expect(result.current.canGoNext).toBe(false);

    act(() => {
      result.current.goPrev();
    });
    expect(result.current.selectedId).toBe('b');
    expect(result.current.currentItem?.id).toBe('b');
  });

  it('exposes a safe error message when searchAds rejects', async () => {
    mockSearchAds.mockRejectedValueOnce(new Error('network down'));

    const { result } = renderHook(() =>
      useDetailsMapListingsStream({
        source: 'search',
        query: { query: 'q', sortBy: 'views:desc' } as any,
      })
    );

    await waitFor(() => expect(result.current.isInitLoading).toBe(false));
    expect(result.current.error).toBeTruthy();
    expect(result.current.streamItems).toEqual([]);
    expect(result.current.markers).toEqual([]);
  });

  it('uses nested location lat/lng when locationSnapshot is absent', async () => {
    mockSearchAds.mockResolvedValueOnce({
      data: [
        {
          id: 'nested',
          title: 'Nested location ad',
          status: 'ACTIVE',
          paidStatus: [],
          price: 1000,
          currency: 'UZS',
          location: {
            lat: 41.311081,
            lng: 69.240562,
            address: 'Tashkent',
          },
        },
      ],
      hasMore: false,
      nextCursor: null,
    });

    const { result } = renderHook(() =>
      useDetailsMapListingsStream({
        source: 'search',
        query: { query: 'q', sortBy: 'views:desc' } as any,
      })
    );

    await waitFor(() => expect(result.current.isInitLoading).toBe(false));

    expect(result.current.markers).toHaveLength(1);
    expect(result.current.markers[0]?.baseLat).toBeCloseTo(41.311081, 6);
    expect(result.current.markers[0]?.baseLng).toBeCloseTo(69.240562, 6);
  });

  it('uses geojson location coordinates when lat/lng fields are absent', async () => {
    mockSearchAds.mockResolvedValueOnce({
      data: [
        {
          id: 'geojson',
          title: 'Geojson location ad',
          status: 'ACTIVE',
          paidStatus: [],
          price: 1000,
          currency: 'UZS',
          location: {
            type: 'Point',
            coordinates: [69.240562, 41.311081],
          },
        },
      ],
      hasMore: false,
      nextCursor: null,
    });

    const { result } = renderHook(() =>
      useDetailsMapListingsStream({
        source: 'search',
        query: { query: 'q', sortBy: 'views:desc' } as any,
      })
    );

    await waitFor(() => expect(result.current.isInitLoading).toBe(false));

    expect(result.current.markers).toHaveLength(1);
    expect(result.current.markers[0]?.baseLat).toBeCloseTo(41.311081, 6);
    expect(result.current.markers[0]?.baseLng).toBeCloseTo(69.240562, 6);
  });
});
