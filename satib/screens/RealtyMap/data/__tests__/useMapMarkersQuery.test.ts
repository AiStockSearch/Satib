/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { renderHook, waitFor } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { adsApi } from '@/api/ads';

import { useMapMarkersQuery } from '../useMapMarkersQuery';

jest.mock('@/api/ads', () => ({
  adsApi: {
    searchMap: jest.fn(),
  },
}));

const mockSearchMap = adsApi.searchMap as jest.MockedFunction<typeof adsApi.searchMap>;

describe('useMapMarkersQuery cache behavior', () => {
  let queryClient: QueryClient;

  beforeEach(() => {
    queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    mockSearchMap.mockReset();
  });

  function wrapper() {
    return function W({ children }: { children: React.ReactNode }) {
      return React.createElement(QueryClientProvider, { client: queryClient }, children);
    };
  }

  it('reuses cached markers for the same bbox/subcategory/zoom key on rerender', async () => {
    mockSearchMap.mockResolvedValue([
      {
        id: 'marker-1',
        latitude: 41.31,
        longitude: 69.24,
      },
    ] as any);

    const bbox = {
      ne_lat: 41.4,
      ne_lng: 69.3,
      sw_lat: 41.2,
      sw_lng: 69.1,
    };

    const { result, rerender } = renderHook(() => useMapMarkersQuery({ bbox, subcategory: 'apartments', zoomBucket: 9 }), {
      wrapper: wrapper(),
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(mockSearchMap).toHaveBeenCalledTimes(1);
    expect(result.current.data).toHaveLength(1);

    rerender();

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toHaveLength(1);
    expect(mockSearchMap).toHaveBeenCalledTimes(1);
  });

  it('does not refetch when bbox values stay the same across new object references', async () => {
    mockSearchMap.mockResolvedValue([
      {
        id: 'marker-1',
        latitude: 41.31,
        longitude: 69.24,
      },
    ] as any);

    const initialProps = {
      bbox: {
        ne_lat: 41.4,
        ne_lng: 69.3,
        sw_lat: 41.2,
        sw_lng: 69.1,
      },
      subcategory: 'apartments',
      zoomBucket: 9,
    };
    const { result, rerender } = renderHook(
      ({ bbox, subcategory, zoomBucket }) => useMapMarkersQuery({ bbox, subcategory, zoomBucket }),
      {
        initialProps,
        wrapper: wrapper(),
      },
    );

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(mockSearchMap).toHaveBeenCalledTimes(1);

    rerender({
      bbox: {
        ne_lat: 41.4,
        ne_lng: 69.3,
        sw_lat: 41.2,
        sw_lng: 69.1,
      },
      subcategory: 'apartments',
      zoomBucket: 9,
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(mockSearchMap).toHaveBeenCalledTimes(1);
  });
});
