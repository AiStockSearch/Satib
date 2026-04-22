import React from 'react';
import { renderHook, waitFor } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { EventBus } from '@/core/events';
import { FavoriteRemoteSyncProvider } from '@/core/favorites/FavoriteRemoteSyncContext';
import { AppCoreProvider } from '@/core/react/AppCoreProvider';
import { FamousProvider } from '@/core/react/contexts/FamousContext';
import { useDetailsScreenData } from '../useDetailsScreenData';

const mockGetAdDetails = jest.fn();
const mockGetAds = jest.fn();
const mockFavoritesCheck = jest.fn();
const mockGetUserById = jest.fn();

jest.mock('@/api/ads/adsApi', () => {
  const actual = jest.requireActual('@/api/ads/adsApi');
  return {
    ...actual,
    adsApi: {
      ...actual.adsApi,
      getAdDetails: (...args: unknown[]) => mockGetAdDetails(...args),
      getAds: (...args: unknown[]) => mockGetAds(...args),
    },
  };
});

jest.mock('@/api/ads/favoritesApi', () => {
  const actual = jest.requireActual('@/api/ads/favoritesApi');
  return {
    ...actual,
    favoritesApi: {
      ...actual.favoritesApi,
      check: (...args: unknown[]) => mockFavoritesCheck(...args),
    },
  };
});

jest.mock('@/api/users/usersApi', () => {
  const actual = jest.requireActual('@/api/users/usersApi');
  return {
    ...actual,
    usersApi: {
      ...actual.usersApi,
      getUserById: (...args: unknown[]) => mockGetUserById(...args),
    },
  };
});

function wrapperForClient(qc: QueryClient) {
  const eventBus = new EventBus();
  return function W({ children }: { children: React.ReactNode }) {
    return (
      <LinguiProvider>
        <QueryClientProvider client={qc}>
          <AppCoreProvider eventBus={eventBus}>
            <FamousProvider>
              <FavoriteRemoteSyncProvider>{children}</FavoriteRemoteSyncProvider>
            </FamousProvider>
          </AppCoreProvider>
        </QueryClientProvider>
      </LinguiProvider>
    );
  };
}

describe('useDetailsScreenData (location snapshot)', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockGetAds.mockResolvedValue({ data: [], nextCursor: undefined, hasMore: false });
  });

  it('overrides vmForView.locationTitle from route locationSnapshot when provided', async () => {
    mockFavoritesCheck.mockResolvedValueOnce({ isFavorite: false });
    mockGetUserById.mockResolvedValueOnce(null);
    mockGetAdDetails.mockResolvedValueOnce({
      id: 'ad-1',
      title: 'Ad title',
      priceText: '100',
      statusTags: [],
      locationTitle: 'From backend',
      locationSubtitle: '',
      latitude: 41.3,
      longitude: 69.2,
      description: '',
      characteristics: [],
      quickQuestions: [],
      listingMeta: { listingNumber: '1', publishedAt: '2024-01-01', views: 1 },
      seller: {
        id: 'seller-1',
        name: 'Seller',
        avatarUrl: null,
        ratingText: '',
        reviewsText: '',
        reviewsUrl: null,
        lastSeenText: '',
        replySpeedText: '',
        phone: null,
      },
      images: [],
      similarItems: [],
      isFavorite: false,
    });

    const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const { result } = renderHook(
      () =>
        useDetailsScreenData({
          itemId: 'ad-1',
          title: undefined,
          mapBrowseResult: null,
          locationSnapshot: {
            latitude: 41.301,
            longitude: 69.201,
            addressLabel: 'Snapshot address',
          },
          priceHint: undefined,
          sellerReviewsForms: { zero: 'отзывов', one: 'отзыв', few: 'отзыва', many: 'отзывов' },
        }),
      { wrapper: wrapperForClient(qc) }
    );

    await waitFor(() => {
      expect(result.current.detailsQuery.isSuccess).toBe(true);
    });

    await waitFor(() => {
      expect(result.current.vmForView.locationTitle).toBe('Snapshot address');
    });
  });

  it('uses priceHint.text as fallback when backend priceText is empty', async () => {
    mockFavoritesCheck.mockResolvedValueOnce({ isFavorite: false });
    mockGetUserById.mockResolvedValueOnce(null);
    mockGetAdDetails.mockResolvedValueOnce({
      id: 'ad-1',
      title: 'Ad title',
      priceText: '',
      statusTags: [],
      locationTitle: 'From backend',
      locationSubtitle: '',
      latitude: 41.3,
      longitude: 69.2,
      description: '',
      characteristics: [],
      quickQuestions: [],
      listingMeta: { listingNumber: '1', publishedAt: '2024-01-01', views: 1 },
      seller: {
        id: 'seller-1',
        name: 'Seller',
        avatarUrl: null,
        ratingText: '',
        reviewsText: '',
        reviewsUrl: null,
        lastSeenText: '',
        replySpeedText: '',
        phone: null,
      },
      images: [],
      similarItems: [],
      isFavorite: false,
    });

    const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const { result } = renderHook(
      () =>
        useDetailsScreenData({
          itemId: 'ad-1',
          title: undefined,
          mapBrowseResult: null,
          priceHint: { kind: 'free', text: 'Бесплатно' },
          sellerReviewsForms: { zero: 'отзывов', one: 'отзыв', few: 'отзыва', many: 'отзывов' },
        }),
      { wrapper: wrapperForClient(qc) }
    );

    await waitFor(() => {
      expect(result.current.detailsQuery.isSuccess).toBe(true);
    });

    expect(result.current.vm.priceText).toBe('Бесплатно');
  });

  it('fills similarItems from feed recommendations when backend similar list is empty', async () => {
    mockFavoritesCheck.mockResolvedValueOnce({ isFavorite: false });
    mockGetUserById.mockResolvedValueOnce(null);
    mockGetAdDetails.mockResolvedValueOnce({
      id: 'ad-1',
      title: 'Ad title',
      priceText: '100',
      statusTags: [],
      locationTitle: 'From backend',
      locationSubtitle: '',
      latitude: 41.3,
      longitude: 69.2,
      description: '',
      characteristics: [],
      quickQuestions: [],
      listingMeta: { listingNumber: '1', publishedAt: '2024-01-01', views: 1 },
      seller: {
        id: 'seller-1',
        name: 'Seller',
        avatarUrl: null,
        ratingText: '',
        reviewsText: '',
        reviewsUrl: null,
        lastSeenText: '',
        replySpeedText: '',
        phone: null,
      },
      images: [],
      similarItems: [],
      isFavorite: false,
    });
    mockGetAds.mockResolvedValueOnce({
      data: [
        {
          id: 'ad-2',
          title: 'Рекомендация 1',
          status: 'ACTIVE',
          paidStatus: [],
          price: 100000,
          currency: 'UZS',
          isNegotiable: false,
          isExchange: false,
          isFree: false,
          photos: [{ id: 'p1', position: 1, url: 'https://example.com/1.jpg' }],
          city_name: 'Ташкент',
        },
        {
          id: 'ad-3',
          title: 'Рекомендация 2',
          status: 'ACTIVE',
          paidStatus: [],
          isNegotiable: true,
          isExchange: false,
          isFree: false,
          previewUrl: 'https://example.com/2.jpg',
          city_name: 'Самарканд',
        },
      ],
      nextCursor: undefined,
      hasMore: false,
    });

    const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const { result } = renderHook(
      () =>
        useDetailsScreenData({
          itemId: 'ad-1',
          title: undefined,
          mapBrowseResult: null,
          priceHint: undefined,
          sellerReviewsForms: { zero: 'отзывов', one: 'отзыв', few: 'отзыва', many: 'отзывов' },
        }),
      { wrapper: wrapperForClient(qc) }
    );

    await waitFor(() => {
      expect(result.current.detailsQuery.isSuccess).toBe(true);
    });
    await waitFor(() => {
      expect(result.current.vmForView.similarItems.length).toBe(2);
    });

    expect(result.current.vmForView.similarItems[0].id).toBe('ad-2');
    expect(result.current.vmForView.similarItems[1].priceText).toBe('Договорная');
  });
});

