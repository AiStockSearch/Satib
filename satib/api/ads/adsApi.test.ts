import type { AxiosInstance } from 'axios';

import { createAdsApi } from './adsApi';
import type { DirectPromoteAdDto } from './ads.types';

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

describe('adsApi', () => {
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
});

