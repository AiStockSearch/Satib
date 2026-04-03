import type { AxiosInstance } from 'axios';

import { createReviewsApi } from './reviewsApi';

const itemsSample = {
  items: [
    {
      id: 'rev-1',
      adId: 'ad-1',
      sellerId: 'seller-1',
      buyerId: 'buyer-1',
      rating: 5,
      comment: 'ok',
      photos: [],
      userBlockShort: null,
      adBlockShort: { id: 'ad-1', title: 'T', price: 1, adPhotoUrl: null },
      hasReply: false,
      isReported: false,
      createdAt: '2025-01-01T12:00:00.000Z',
      updatedAt: '2025-01-01T12:00:00.000Z',
      reply: null,
    },
  ],
  meta: { limit: 10, hasMore: false, nextCursor: null },
};

jest.mock('@/api/http/axiosClient', () => ({
  createAuthenticatedAxiosClient: jest.fn((): AxiosInstance => {
    const http = {
      get: jest.fn(async () => ({ status: 200, data: itemsSample })),
      post: jest.fn(async () => ({ status: 201, data: { id: 'r-new', text: 'hi', createdAt: '2025-01-01T00:00:00.000Z' } })),
      delete: jest.fn(async () => ({ status: 204, data: undefined })),
    };
    return http as unknown as AxiosInstance;
  }),
}));

function lastMockHttp(): AxiosInstance {
  const { createAuthenticatedAxiosClient } = jest.requireMock('@/api/http/axiosClient') as {
    createAuthenticatedAxiosClient: jest.Mock;
  };
  const results = createAuthenticatedAxiosClient.mock.results;
  const last = results[results.length - 1]?.value as AxiosInstance | undefined;
  if (!last) throw new Error('createAuthenticatedAxiosClient mock: no instance');
  return last;
}

describe('reviewsApi', () => {
  it('listReviewsBySeller uses path and query params', async () => {
    const api = createReviewsApi({ baseUrl: 'https://example.com' });
    const http = lastMockHttp();

    await api.listReviewsBySeller('11111111-1111-1111-1111-111111111111', {
      limit: 20,
      sort: 'newest',
      withPhoto: true,
    });

    expect(http.get).toHaveBeenCalledWith('/reviews/by-seller/11111111-1111-1111-1111-111111111111', {
      params: { limit: 20, sort: 'newest', withPhoto: true },
    });
  });

  it('listReviewsByBuyer uses path and cursor', async () => {
    const api = createReviewsApi({ baseUrl: 'https://example.com' });
    const http = lastMockHttp();

    await api.listReviewsByBuyer('22222222-2222-2222-2222-222222222222', {
      limit: 15,
      cursor: 'abc',
      sort: 'oldest',
    });

    expect(http.get).toHaveBeenCalledWith('/reviews/by-buyer/22222222-2222-2222-2222-222222222222', {
      params: { limit: 15, cursor: 'abc', sort: 'oldest' },
    });
  });

  it('listReviewsByAd encodes ad id', async () => {
    const api = createReviewsApi({ baseUrl: 'https://example.com' });
    const http = lastMockHttp();

    await api.listReviewsByAd('aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee');

    expect(http.get).toHaveBeenCalledWith('/reviews/by-ad/aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee', {
      params: undefined,
    });
  });

  it('createSellerReply posts to /reviews/:id/reply', async () => {
    const api = createReviewsApi({ baseUrl: 'https://example.com' });
    const http = lastMockHttp();

    await api.createSellerReply('rev-1', { text: 'Спасибо' });

    expect(http.post).toHaveBeenCalledWith('/reviews/rev-1/reply', { text: 'Спасибо' });
  });

  it('reportReview posts OpenAPI body { reason }', async () => {
    const api = createReviewsApi({ baseUrl: 'https://example.com' });
    const http = lastMockHttp();

    await api.reportReview('rev-2', { reason: 'Спам; Оскорбления\n\nКомментарий пользователя' });

    expect(http.post).toHaveBeenCalledWith('/reviews/rev-2/report', {
      reason: 'Спам; Оскорбления\n\nКомментарий пользователя',
    });
  });
});
