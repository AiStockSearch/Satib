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

  it('composes query key with trimmed listing id', async () => {
    mockSearchMapPoint.mockResolvedValueOnce(null);

    renderHook(() => useMapPointQuery({ listingId: '  listing-42  ' }), {
      wrapper: wrapper(),
    });

    await waitFor(() => expect(mockSearchMapPoint).toHaveBeenCalledTimes(1));
    expect(mockSearchMapPoint).toHaveBeenCalledWith({ listingId: 'listing-42' });
    expect(queryClient.getQueryData(['map-point', 'listing-42'])).toBeNull();
    expect(queryClient.getQueryData(['map-point', '  listing-42  '])).toBeUndefined();
  });

  it('does not call adsApi.searchMapPoint when listingId is empty and enabled=false', async () => {
    const { result } = renderHook(() => useMapPointQuery({ listingId: '   ', enabled: false }), {
      wrapper: wrapper(),
    });

    await waitFor(() => expect(result.current.fetchStatus).toBe('idle'));
    expect(result.current.isFetching).toBe(false);
    expect(mockSearchMapPoint).not.toHaveBeenCalled();
  });

  it('calls adsApi.searchMapPoint with listingId when enabled=true', async () => {
    mockSearchMapPoint.mockResolvedValueOnce(null);

    renderHook(() => useMapPointQuery({ listingId: 'listing-99', enabled: true }), {
      wrapper: wrapper(),
    });

    await waitFor(() => expect(mockSearchMapPoint).toHaveBeenCalledTimes(1));
    expect(mockSearchMapPoint).toHaveBeenCalledWith({ listingId: 'listing-99' });
  });
});
