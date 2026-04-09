import { createAuthApi } from '@/api/auth/authApi';

describe('authApi.refreshTokens', () => {
  it('POST /auth/mobile/refresh отправляет refreshToken в body (cookie как fallback)', async () => {
    const api = createAuthApi({ baseUrl: 'https://example.test' });
    const path = 'https://example.test/serverApi/auth/mobile/refresh';

    const fetchSpy = jest.spyOn(globalThis, 'fetch' as any).mockImplementation(async (input: any, init?: any) => {
      expect(String(input)).toBe(path);
      const headers = (init?.headers ?? {}) as Record<string, unknown>;
      const cookie = String(headers.Cookie ?? headers.cookie ?? '');
      expect(cookie).toContain('siteRefreshToken=r1');
      expect(String(init?.body ?? '')).toBe(JSON.stringify({ refreshToken: 'r1' }));
      return {
        status: 201,
        text: async () =>
          JSON.stringify({
            accessToken: 'a2',
            refreshToken: 'r2',
          }),
      } as any;
    });

    const result = await api.refreshTokens({ refreshToken: 'r1' }, 'site');
    expect(result).toEqual({ accessToken: 'a2', refreshToken: 'r2' });
    fetchSpy.mockRestore();
  });

  it('без refreshToken не ходит в сеть', async () => {
    const api = createAuthApi({ baseUrl: 'https://example.test' });
    const fetchSpy = jest.spyOn(globalThis, 'fetch' as any).mockImplementation(async () => {
      throw new Error('should_not_call_fetch');
    });

    await expect(api.refreshTokens({ refreshToken: '   ' }, 'site')).rejects.toThrow('AUTH_REFRESH_TOKEN_REQUIRED');
    fetchSpy.mockRestore();
  });
});

