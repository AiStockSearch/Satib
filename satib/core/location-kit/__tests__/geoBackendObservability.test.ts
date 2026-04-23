jest.mock('@/core/logger', () => ({
  uiLogInfo: jest.fn(),
  uiLogWarn: jest.fn(),
}));

import { uiLogWarn } from '@/core/logger';

import { fetchGeoBackendReverse, fetchGeoBackendSuggest } from '../resolve/geoBackend';

describe('geoBackend observability', () => {
  const prevServerUrl = process.env.EXPO_PUBLIC_SATIB_SERVER_API_URL;
  const prevTestFlag = process.env.EXPO_PUBLIC_ENABLE_GEO_BACKEND_IN_TEST;

  beforeEach(() => {
    jest.clearAllMocks();
    process.env.EXPO_PUBLIC_SATIB_SERVER_API_URL = 'https://example.com';
    process.env.EXPO_PUBLIC_ENABLE_GEO_BACKEND_IN_TEST = '1';
    globalThis.fetch = jest.fn() as unknown as typeof fetch;
  });

  afterEach(() => {
    process.env.EXPO_PUBLIC_SATIB_SERVER_API_URL = prevServerUrl;
    process.env.EXPO_PUBLIC_ENABLE_GEO_BACKEND_IN_TEST = prevTestFlag;
  });

  it('emits geo.reverse.http_error on non-OK reverse response', async () => {
    (globalThis.fetch as jest.Mock).mockResolvedValue({
      ok: false,
      status: 502,
    });
    await fetchGeoBackendReverse(1, 2, { correlationId: 'c-rev' });
    expect(uiLogWarn).toHaveBeenCalledWith(
      'geo.reverse.http_error',
      expect.objectContaining({ status: 502, correlationId: 'c-rev' }),
    );
  });

  it('emits geo.suggest.http_error on non-OK suggest response', async () => {
    (globalThis.fetch as jest.Mock).mockResolvedValue({
      ok: false,
      status: 400,
    });
    await fetchGeoBackendSuggest('ab', { correlationId: 'c-sug' });
    expect(uiLogWarn).toHaveBeenCalledWith(
      'geo.suggest.http_error',
      expect.objectContaining({ status: 400, correlationId: 'c-sug' }),
    );
  });
});
