import type { AxiosInstance } from 'axios';

import { createAdsApi } from './adsApi';

const mockPublicGet = jest.fn() as jest.MockedFunction<AxiosInstance['get']>;

jest.mock('@/api/http/axiosClient', () => {
  return {
    createAuthenticatedAxiosClient: jest.fn(() => {
      const http: Partial<AxiosInstance> = {
        get: jest.fn(async () => ({ status: 200, data: {} })) as unknown as AxiosInstance['get'],
        post: jest.fn(async () => ({ status: 200, data: {} })) as unknown as AxiosInstance['post'],
        patch: jest.fn(async () => ({ status: 200, data: {} })) as unknown as AxiosInstance['patch'],
      };
      return http as AxiosInstance;
    }),
    createPublicAxiosClient: jest.fn(() => {
      const http: Partial<AxiosInstance> = {
        get: mockPublicGet,
      };
      return http as AxiosInstance;
    }),
  };
});

describe('adsApi map endpoints', () => {
  beforeEach(() => {
    mockPublicGet.mockReset();
  });

  it('calls /ads/search/map with bbox params and normalizes markers', async () => {
    mockPublicGet.mockResolvedValueOnce({
      status: 200,
      data: {
        data: [
          {
            id: 'listing-1',
            lat: 41.3111,
            lng: 69.2797,
            price: { display: { amount: 250000, currency: 'USD' } },
            category_slug: 'realty',
            subcategory_slug: 'rent-home',
            is_favorite: true,
          },
        ],
      },
    } as never);
    const api = createAdsApi();

    const result = await api.searchMap({
      ne_lat: 41.4,
      ne_lng: 69.4,
      sw_lat: 41.2,
      sw_lng: 69.2,
      categorySlug: 'realty',
    });

    expect(mockPublicGet).toHaveBeenCalledWith('/ads/search/map', {
      params: {
        ne_lat: 41.4,
        ne_lng: 69.4,
        sw_lat: 41.2,
        sw_lng: 69.2,
        categorySlug: 'realty',
      },
    });
    expect(result).toEqual([
      expect.objectContaining({
        listingId: 'listing-1',
        latitude: 41.3111,
        longitude: 69.2797,
        categorySlug: 'realty',
        subcategorySlug: 'rent-home',
        isFavorite: true,
      }),
    ]);
  });

  it('calls /ads/search/map/point and normalizes selected listing card', async () => {
    mockPublicGet.mockResolvedValueOnce({
      status: 200,
      data: {
        data: {
          id: 'listing-1',
          lat: 41.31,
          lng: 69.27,
          title: '3-room apartment',
          price: 125000,
          currency: 'USD',
          category_slug: 'realty',
          subcategory_slug: 'buy-home',
        },
      },
    } as never);
    const api = createAdsApi();

    const result = await api.searchMapPoint({ listingId: 'listing-1' });

    expect(mockPublicGet).toHaveBeenCalledWith('/ads/search/map/point', {
      params: { id: 'listing-1' },
    });
    expect(result).toEqual(
      expect.objectContaining({
        listingId: 'listing-1',
        latitude: 41.31,
        longitude: 69.27,
        title: '3-room apartment',
        categorySlug: 'realty',
        subcategorySlug: 'buy-home',
      }),
    );
  });
});
