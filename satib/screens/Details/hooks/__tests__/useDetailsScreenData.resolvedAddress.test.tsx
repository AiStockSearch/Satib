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
const mockFavoritesCheck = jest.fn();
const mockGetUserById = jest.fn();

jest.mock('@/api/ads/adsApi', () => {
  const actual = jest.requireActual('@/api/ads/adsApi');
  return {
    ...actual,
    adsApi: {
      ...actual.adsApi,
      getAdDetails: (...args: unknown[]) => mockGetAdDetails(...args),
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

const mockResolveAddressByCoordinates = jest.fn();
jest.mock('@/hooks/useOpenStreetMap', () => ({
  useOpenStreetMap: () => ({
    resolveAddressByCoordinates: (...args: unknown[]) => mockResolveAddressByCoordinates(...args),
  }),
}));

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

describe('useDetailsScreenData (resolved address)', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('overrides vmForView.locationTitle with resolvedAddress when coords are valid', async () => {
    mockFavoritesCheck.mockResolvedValueOnce({ isFavorite: false });
    mockResolveAddressByCoordinates.mockResolvedValueOnce('Resolved Address');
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
          priceHint: undefined,
          sellerReviewsForms: { zero: 'отзывов', one: 'отзыв', few: 'отзыва', many: 'отзывов' },
        }),
      { wrapper: wrapperForClient(qc) }
    );

    await waitFor(() => {
      expect(result.current.detailsQuery.isSuccess).toBe(true);
    });

    await waitFor(() => {
      expect(result.current.vmForView.locationTitle).toBe('Resolved Address');
    });
  });

  it('uses priceHint.text as fallback when backend priceText is empty', async () => {
    mockFavoritesCheck.mockResolvedValueOnce({ isFavorite: false });
    mockResolveAddressByCoordinates.mockResolvedValueOnce('');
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
});

