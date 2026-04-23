/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { renderHook, waitFor } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { adsApi } from '@/api/ads';

import { useMapPointQuery } from '../useMapPointQuery';

jest.mock('@/api/ads', () => ({
  adsApi: {
    searchMapPoint: jest.fn(),
  },
}));

const mockSearchMapPoint = adsApi.searchMapPoint as jest.MockedFunction<typeof adsApi.searchMapPoint>;

describe('useMapPointQuery', () => {
  let queryClient: QueryClient;

  beforeEach(() => {
    queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    mockSearchMapPoint.mockReset();
  });

  function wrapper() {
    return function W({ children }: { children: React.ReactNode }) {
      return React.createElement(QueryClientProvider, { client: queryClient }, children);
    };
  }

  it('composes query key from coordinates', async () => {
    mockSearchMapPoint.mockResolvedValueOnce(null);

    renderHook(() => useMapPointQuery({ lat: 41.3123456, lng: 69.2789012 }), {
      wrapper: wrapper(),
    });

    await waitFor(() => expect(mockSearchMapPoint).toHaveBeenCalledTimes(1));
    expect(mockSearchMapPoint).toHaveBeenCalledWith({ lat: 41.3123456, lng: 69.2789012 });
    expect(queryClient.getQueryData(['map-point', '41.312346:69.278901'])).toBeNull();
  });

  it('does not call adsApi.searchMapPoint when coordinates are invalid and enabled=false', async () => {
    const { result } = renderHook(() => useMapPointQuery({ lat: null, lng: null, enabled: false }), {
      wrapper: wrapper(),
    });

    await waitFor(() => expect(result.current.fetchStatus).toBe('idle'));
    expect(result.current.isFetching).toBe(false);
    expect(mockSearchMapPoint).not.toHaveBeenCalled();
  });

  it('calls adsApi.searchMapPoint with coordinates when enabled=true', async () => {
    mockSearchMapPoint.mockResolvedValueOnce(null);

    renderHook(() => useMapPointQuery({ lat: 41.31, lng: 69.27, enabled: true }), {
      wrapper: wrapper(),
    });

    await waitFor(() => expect(mockSearchMapPoint).toHaveBeenCalledTimes(1));
    expect(mockSearchMapPoint).toHaveBeenCalledWith({ lat: 41.31, lng: 69.27 });
  });
});
