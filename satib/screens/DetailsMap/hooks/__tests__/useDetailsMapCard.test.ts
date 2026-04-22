/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { act, renderHook, waitFor } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { adsApi } from '@/api/ads';
import type { AdDetailsResponseDto } from '@/api/ads/ads.types';

import { useDetailsMapCard } from '../useDetailsMapCard';

jest.mock('@/api/ads', () => ({
  adsApi: {
    getAdDetails: jest.fn(),
  },
}));

const mockGetAdDetails = adsApi.getAdDetails as jest.MockedFunction<typeof adsApi.getAdDetails>;

function minimalCard(id: string, over: Partial<AdDetailsResponseDto> = {}): AdDetailsResponseDto {
  return {
    id,
    title: 'Title',
    priceText: '',
    statusTags: [],
    locationTitle: '',
    locationSubtitle: '',
    latitude: 0,
    longitude: 0,
    description: '',
    characteristics: [],
    seller: {
      id: 's1',
      name: 'Seller',
      avatarUrl: null,
      ratingText: '',
      reviewsText: '',
      reviewsUrl: null,
      lastSeenText: '',
      replySpeedText: '',
      phone: null,
    },
    quickQuestions: [],
    listingMeta: { listingNumber: id, publishedAt: '', views: 0 },
    similarItems: [],
    images: [],
    isFavorite: false,
    ...over,
  };
}

describe('useDetailsMapCard', () => {
  let queryClient: QueryClient;

  beforeEach(() => {
    queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    mockGetAdDetails.mockReset();
  });

  function wrapper() {
    return function W({ children }: { children: React.ReactNode }) {
      return React.createElement(QueryClientProvider, { client: queryClient }, children);
    };
  }

  it('does not fetch when selectedId is null and uses ads/details/null cache key', () => {
    const { result } = renderHook(() => useDetailsMapCard(null), { wrapper: wrapper() });

    expect(mockGetAdDetails).not.toHaveBeenCalled();
    expect(result.current.isLoading).toBe(false);
    expect(result.current.card).toBeUndefined();
    expect(queryClient.getQueryData(['ads', 'details', null])).toBeUndefined();
  });

  it('fetches by selected id, stores under ads/details/id, and exposes card', async () => {
    mockGetAdDetails.mockResolvedValueOnce(minimalCard('ad-1'));

    const { result } = renderHook(() => useDetailsMapCard('ad-1'), { wrapper: wrapper() });

    expect(result.current.isLoading).toBe(true);

    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(mockGetAdDetails).toHaveBeenCalledTimes(1);
    expect(mockGetAdDetails).toHaveBeenCalledWith('ad-1');
    expect(result.current.card?.id).toBe('ad-1');
    expect(result.current.error).toBeNull();
    expect(queryClient.getQueryData<AdDetailsResponseDto>(['ads', 'details', 'ad-1'])?.id).toBe('ad-1');
  });

  it('reuses cache when returning to a previously selected id', async () => {
    mockGetAdDetails.mockImplementation((id: string) => Promise.resolve(minimalCard(id)));

    const { result, rerender } = renderHook(({ id }: { id: string | null }) => useDetailsMapCard(id), {
      wrapper: wrapper(),
      initialProps: { id: 'a' as string | null },
    });

    await waitFor(() => expect(result.current.card?.id).toBe('a'));
    expect(mockGetAdDetails).toHaveBeenCalledTimes(1);

    rerender({ id: 'b' });
    await waitFor(() => expect(result.current.card?.id).toBe('b'));
    expect(mockGetAdDetails).toHaveBeenCalledTimes(2);

    rerender({ id: 'a' });
    await waitFor(() => expect(result.current.card?.id).toBe('a'));
    expect(mockGetAdDetails).toHaveBeenCalledTimes(2);
  });

  it('prefetch populates cache so selecting the same id does not trigger another fetch', async () => {
    mockGetAdDetails.mockResolvedValue(minimalCard('pre-1'));

    const { result, rerender } = renderHook(({ id }: { id: string | null }) => useDetailsMapCard(id), {
      wrapper: wrapper(),
      initialProps: { id: null as string | null },
    });

    await act(async () => {
      await result.current.prefetchCard('pre-1');
    });

    expect(mockGetAdDetails).toHaveBeenCalledTimes(1);
    expect(queryClient.getQueryData(['ads', 'details', 'pre-1'])).toBeDefined();

    rerender({ id: 'pre-1' });

    await waitFor(() => expect(result.current.card?.id).toBe('pre-1'));
    expect(mockGetAdDetails).toHaveBeenCalledTimes(1);
  });
});
