import React from 'react';
import { renderHook, waitFor } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { adsApi } from '@/api/ads';
import { serializeBoundingBox } from '@/screens/RealtyMap/domain/mapViewportGuards';

import { realtyMapQueryKeys } from '../realtyMapQueryKeys';
import { useMapMarkersQuery } from '../useMapMarkersQuery';

jest.mock('@/api/ads', () => ({
  adsApi: {
    searchMap: jest.fn(),
  },
}));

const mockSearchMap = adsApi.searchMap as jest.MockedFunction<typeof adsApi.searchMap>;

function createWrapper(queryClient: QueryClient) {
  return function Wrapper({ children }: { children: React.ReactNode }) {
    return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
  };
}

describe('useMapMarkersQuery', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('composes query key with serialized bbox, subcategory and zoom bucket', async () => {
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    const wrapper = createWrapper(queryClient);
    const bbox = { ne_lat: 41.4, ne_lng: 69.4, sw_lat: 41.2, sw_lng: 69.2 };

    mockSearchMap.mockResolvedValueOnce([]);

    renderHook(() => useMapMarkersQuery({ bbox, subcategory: 'buy-home', zoomBucket: 12, enabled: true }), {
      wrapper,
    });

    await waitFor(() => expect(mockSearchMap).toHaveBeenCalledTimes(1));

    expect(
      queryClient.getQueryState(realtyMapQueryKeys.markers(serializeBoundingBox(bbox), '', 'buy-home', 12)),
    ).toBeDefined();
  });

  it('does not call adsApi.searchMap when query is disabled', async () => {
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    const wrapper = createWrapper(queryClient);
    const bbox = { ne_lat: 41.4, ne_lng: 69.4, sw_lat: 41.2, sw_lng: 69.2 };

    renderHook(() => useMapMarkersQuery({ bbox, subcategory: 'buy-home', zoomBucket: 7, enabled: false }), {
      wrapper,
    });

    await waitFor(() => {
      expect(mockSearchMap).not.toHaveBeenCalled();
    });
  });

  it('calls adsApi.searchMap with trimmed subcategory', async () => {
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    const wrapper = createWrapper(queryClient);
    const bbox = { ne_lat: 41.4, ne_lng: 69.4, sw_lat: 41.2, sw_lng: 69.2 };

    mockSearchMap.mockResolvedValueOnce([]);

    renderHook(() => useMapMarkersQuery({ bbox, subcategory: ' buy-home ', enabled: true }), { wrapper });

    await waitFor(() => expect(mockSearchMap).toHaveBeenCalledTimes(1));
    expect(mockSearchMap).toHaveBeenCalledWith({
      ...bbox,
      subcategorySlug: 'buy-home',
    });
  });

  it('handles undefined subcategory without crash', async () => {
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    const wrapper = createWrapper(queryClient);
    const bbox = { ne_lat: 41.4, ne_lng: 69.4, sw_lat: 41.2, sw_lng: 69.2 };

    mockSearchMap.mockResolvedValueOnce([]);

    renderHook(() => useMapMarkersQuery({ bbox, subcategory: undefined, enabled: true }), { wrapper });

    await waitFor(() => expect(mockSearchMap).toHaveBeenCalledTimes(1));
    expect(mockSearchMap).toHaveBeenCalledWith({
      ...bbox,
      subcategorySlug: undefined,
    });
  });
});
