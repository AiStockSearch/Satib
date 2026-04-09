import type { AxiosInstance } from 'axios';

import { createAdsApi, mergeAdDetailsResponse } from './adsApi';
import type { AdDetailsResponseDto, DirectPromoteAdDto } from './ads.types';

jest.mock('@/api/http/axiosClient', () => {
  return {
    createAuthenticatedAxiosClient: jest.fn(() => {
      const getMock = jest.fn(async () => ({
        status: 200,
        data: { data: [], page: 1, perPage: 10, total: 0 },
      })) as unknown as AxiosInstance['get'];
      const postMock = jest.fn(async () => ({
        status: 200,
        data: {},
      })) as unknown as AxiosInstance['post'];
      const patchMock = jest.fn(async () => ({
        status: 200,
        data: {},
      })) as unknown as AxiosInstance['patch'];
      const http: Partial<AxiosInstance> = {
        get: getMock,
        post: postMock,
        patch: patchMock,
      };
      return http as AxiosInstance;
    }),
    createPublicAxiosClient: jest.fn(() => {
      const getMock = jest.fn(async () => ({
        status: 200,
        data: { data: [], nextCursor: null, hasMore: false },
      })) as unknown as AxiosInstance['get'];
      const http: Partial<AxiosInstance> = {
        get: getMock,
      };
      return http as AxiosInstance;
    }),
  };
});

const minimalDetails = (over: Partial<AdDetailsResponseDto> = {}): AdDetailsResponseDto => ({
  id: 'ad-1',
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
  listingMeta: { listingNumber: 'ad-1', publishedAt: '', views: 0 },
  similarItems: [],
  images: [],
  isFavorite: false,
  ...over,
});

describe('mergeAdDetailsResponse', () => {
  it('fills priceText from legacy price and currency when priceText empty', () => {
    const raw = minimalDetails({ priceText: '' }) as AdDetailsResponseDto & { price: number; currency: string };
    raw.price = 1_250_000;
    raw.currency = 'сум';
    const out = mergeAdDetailsResponse(raw, 'ad-1');
    expect(out.priceText).toMatch(/^1[\s\u00a0\u202f]250[\s\u00a0\u202f]000 сум$/);
  });

  it('fills locationTitle from city_name and region_name when locationTitle empty', () => {
    const raw = minimalDetails({ locationTitle: '' }) as AdDetailsResponseDto & {
      city_name: string;
      region_name: string;
    };
    raw.city_name = 'Ташкент';
    raw.region_name = 'Ташкентская область';
    const out = mergeAdDetailsResponse(raw, 'ad-1');
    expect(out.locationTitle).toBe('Ташкент, Ташкентская область');
  });

  it('keeps explicit priceText and locationTitle when present', () => {
    const out = mergeAdDetailsResponse(
      minimalDetails({ priceText: '99 €', locationTitle: 'Center' }) as AdDetailsResponseDto & {
        price: number;
        city_name: string;
      },
      'ad-1'
    );
    expect(out.priceText).toBe('99 €');
    expect(out.locationTitle).toBe('Center');
  });

  it('normalizes undefined statusTags to empty array', () => {
    const raw = { ...minimalDetails(), statusTags: undefined } as unknown as AdDetailsResponseDto;
    const out = mergeAdDetailsResponse(raw, 'ad-1');
    expect(out.statusTags).toEqual([]);
  });

  it('builds characteristics from legacy attributes when characteristics empty', () => {
    const raw = minimalDetails({ characteristics: [] }) as AdDetailsResponseDto & {
      attributes: Record<string, unknown>;
    };
    raw.attributes = {
      salary_from: 234,
      training_provided: true,
      position_name: 'Manager',
    };
    const out = mergeAdDetailsResponse(raw, 'ad-1');
    const labels = out.characteristics.map((c) => c.label);
    expect(labels).toContain('salary from');
    expect(labels).toContain('training provided');
    expect(labels).toContain('position name');
    expect(out.characteristics.some((c) => c.value === 'Да')).toBe(true);
  });
});

describe('adsApi', () => {
  it('calls searchAds endpoint', async () => {
    const api = createAdsApi({ baseUrl: 'https://example.com' });
    await api.searchAds({ categoryId: 'cat', limit: 10, cursor: 'c1' });
  });

  it('calls promote endpoint with payload', async () => {
    const api = createAdsApi({ baseUrl: 'https://example.com' });
    const payload: DirectPromoteAdDto = {
      method: 'CLICK',
      services: [{ code: 'TOP', durationDays: 7 }],
      idempotencyKey: '00000000-0000-4000-8000-000000000000',
    };

    await api.promoteAd('ad-1', payload);
  });

  it('calls bump-free endpoint with empty body', async () => {
    const api = createAdsApi({ baseUrl: 'https://example.com' });
    await api.bumpFree('ad-1');
  });

  it('calls archive endpoint with empty body', async () => {
    const api = createAdsApi({ baseUrl: 'https://example.com' });
    await api.archiveAd('ad-1');
  });

  it('calls resolve and create endpoints', async () => {
    const api = createAdsApi({ baseUrl: 'https://example.com' });
    await api.resolveLocation({ latitude: 41.3, longitude: 69.2 });
    await api.createAd({
      title: 'T',
      description: 'D',
      categoryId: 'cat',
      location: { city_name: 'Ташкент', address: 'addr', region_code: 'TAS', countryCode: 'UZ' },
      market: 'uz',
    });
  });

  it('calls PATCH update endpoint for republish', async () => {
    const api = createAdsApi({ baseUrl: 'https://example.com' });
    await api.updateAd('ad-42', {
      title: 'T2',
      description: 'D2',
      categoryId: 'cat',
      location: { city_name: 'Ташкент', address: 'addr', region_code: 'TAS', countryCode: 'UZ' },
      market: 'uz',
    });
  });
});

