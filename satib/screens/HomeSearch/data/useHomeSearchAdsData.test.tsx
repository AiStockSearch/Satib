import React from 'react';
import { act, renderHook } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { adsApi } from '@/api/ads';

import { useHomeSearchAdsData } from './useHomeSearchAdsData';

jest.mock('@/api/ads', () => ({
  adsApi: {
    searchAds: jest.fn(),
  },
}));

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}

describe('useHomeSearchAdsData', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('does not call search for empty query and no structural filters', async () => {
    (adsApi.searchAds as jest.Mock).mockResolvedValue({ data: [], nextCursor: null, hasMore: false });

    renderHook(
      () =>
        useHomeSearchAdsData({
          query: '   ',
          sortId: 'date_desc',
          locale: 'ru',
          market: 'tj',
        }),
      { wrapper: createWrapper() }
    );

    await act(async () => {
      jest.advanceTimersByTime(300);
    });

    expect(adsApi.searchAds).not.toHaveBeenCalled();
  });

  it('calls searchAds with trimmed query and mapped sort after debounce when query changes', async () => {
    (adsApi.searchAds as jest.Mock).mockResolvedValue({
      data: [{ id: 'ad-1' }],
      nextCursor: null,
      hasMore: false,
    });

    const { rerender } = renderHook(
      ({ query }) =>
        useHomeSearchAdsData({
          query,
          sortId: 'popular',
          locale: 'ru',
          market: 'tj',
        }),
      {
        initialProps: { query: '' },
        wrapper: createWrapper(),
      }
    );

    rerender({ query: '  iphone  ' });

    await act(async () => {
      jest.advanceTimersByTime(299);
    });

    expect(adsApi.searchAds).not.toHaveBeenCalled();

    await act(async () => {
      jest.advanceTimersByTime(1);
    });

    expect(adsApi.searchAds).toHaveBeenCalledTimes(1);
    expect(adsApi.searchAds).toHaveBeenCalledWith(
      expect.objectContaining({
        query: 'iphone',
        sortBy: 'views:desc',
        limit: 20,
        displayCurrency: 'TJS',
      })
    );
  });

  it('calls searchAds on initial render when query is already non-empty', async () => {
    (adsApi.searchAds as jest.Mock).mockResolvedValue({
      data: [{ id: 'ad-1' }],
      nextCursor: null,
      hasMore: false,
    });

    renderHook(
      () =>
        useHomeSearchAdsData({
          query: '  iphone  ',
          sortId: 'popular',
          locale: 'ru',
          market: 'tj',
        }),
      { wrapper: createWrapper() }
    );

    await act(async () => {
      jest.runOnlyPendingTimers();
    });

    expect(adsApi.searchAds).toHaveBeenCalledTimes(1);
    expect(adsApi.searchAds).toHaveBeenCalledWith(
      expect.objectContaining({
        query: 'iphone',
        sortBy: 'views:desc',
        limit: 20,
        displayCurrency: 'TJS',
      })
    );
  });

  it('calls searchAds when only category/region/price filters are set', async () => {
    (adsApi.searchAds as jest.Mock).mockResolvedValue({ data: [], nextCursor: null, hasMore: false });

    renderHook(
      () =>
        useHomeSearchAdsData({
          query: '',
          sortId: null,
          locale: 'ru',
          market: 'uz',
          categoryId: '0dfa88ed-816e-4b12-a376-fd1efbbd8222',
          region: 'tashkent',
          minPrice: 100,
          maxPrice: 5000,
        }),
      { wrapper: createWrapper() }
    );

    await act(async () => {
      jest.runOnlyPendingTimers();
    });

    expect(adsApi.searchAds).toHaveBeenCalledWith(
      expect.objectContaining({
        query: '',
        categoryId: '0dfa88ed-816e-4b12-a376-fd1efbbd8222',
        location: 'tashkent',
        minPrice: 100,
        maxPrice: 5000,
        displayCurrency: 'UZS',
        limit: 20,
      })
    );
  });
});
