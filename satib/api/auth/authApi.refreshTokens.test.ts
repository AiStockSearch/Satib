import MockAdapter from 'axios-mock-adapter';

import { createAuthApi } from '@/api/auth/authApi';

jest.mock('@/api/http/axiosClient', () => {
  const axiosActual = jest.requireActual('axios');
  const publicClient = axiosActual.default.create({ baseURL: 'https://example.test/serverApi' });
  return {
    createPublicAxiosClient: () => publicClient,
    __publicClientForTests: publicClient,
  };
});

describe('authApi.refreshTokens', () => {
  it('POST /auth/mobile/refresh отправляет refreshToken через cookie siteRefreshToken', async () => {
    const api = createAuthApi({ baseUrl: 'https://example.test' });

    const { __publicClientForTests } = require('@/api/http/axiosClient') as { __publicClientForTests: unknown };
    const mock = new MockAdapter(__publicClientForTests as any);

    const path = '/auth/mobile/refresh';

    mock.onPost(path).reply((config) => {
      const headers = (config.headers ?? {}) as Record<string, unknown>;
      const cookie = String(headers.Cookie ?? headers.cookie ?? '');
      expect(cookie).toContain('siteRefreshToken=r1');
      return [
        201,
        {
          accessToken: 'a2',
          refreshToken: 'r2',
        },
      ];
    });

    const result = await api.refreshTokens({ refreshToken: 'r1' }, 'site');
    expect(result).toEqual({ accessToken: 'a2', refreshToken: 'r2' });

    mock.restore();
  });

  it('без refreshToken не ходит в сеть', async () => {
    const api = createAuthApi({ baseUrl: 'https://example.test' });

    const { __publicClientForTests } = require('@/api/http/axiosClient') as { __publicClientForTests: unknown };
    const mock = new MockAdapter(__publicClientForTests as any);
    mock.onAny().reply(500);

    await expect(api.refreshTokens({ refreshToken: '   ' }, 'site')).rejects.toThrow('AUTH_REFRESH_TOKEN_REQUIRED');

    mock.restore();
  });
});

