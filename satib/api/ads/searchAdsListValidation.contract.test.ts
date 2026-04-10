/**
 * LIST-B1 (client): фиксируем цепочку «HTTP 400 с телом §4 handoff → parseSearchAdsListValidationError».
 * Реальная проверка «неизвестный sort → 400» на сервере — staging / команда API (см. handoff §9).
 */
import { createAdsApi } from './adsApi';
import { parseSearchAdsListValidationError } from './parseSearchAdsListValidationError';

jest.mock('@/api/http/axiosClient', () => ({
  createAuthenticatedAxiosClient: jest.fn(() => ({
    get: jest.fn().mockResolvedValue({ status: 200, data: { data: [], page: 1, perPage: 10, total: 0 } }),
    post: jest.fn().mockResolvedValue({ status: 200, data: {} }),
    patch: jest.fn().mockResolvedValue({ status: 200, data: {} }),
  })),
  createPublicAxiosClient: jest.fn(() => ({
    get: jest.fn().mockRejectedValue({
      response: {
        status: 400,
        data: { statusCode: 400, message: 'INVALID_SORT', error: 'Bad Request' },
      },
    }),
  })),
}));

describe('searchAds / getAds validation contract (LIST-B1 client)', () => {
  it('searchAds: rejection is parseable as INVALID_SORT', async () => {
    const api = createAdsApi({ baseUrl: 'https://example.com' });
    let caught: unknown;
    try {
      await api.searchAds({ categoryId: 'cat-1', limit: 1, sort: 'date_desc' });
    } catch (e) {
      caught = e;
    }
    expect(parseSearchAdsListValidationError(caught)).toBe('INVALID_SORT');
  });

  it('getAds: rejection is parseable as INVALID_SORT', async () => {
    const api = createAdsApi({ baseUrl: 'https://example.com' });
    let caught: unknown;
    try {
      await api.getAds({ categoryId: 'cat-1', limit: 1 });
    } catch (e) {
      caught = e;
    }
    expect(parseSearchAdsListValidationError(caught)).toBe('INVALID_SORT');
  });
});
