import MockAdapter from 'axios-mock-adapter';

import { createAuthenticatedAxiosClient } from '@/api/http/axiosClient';
import { createTokenManager } from '@/core/auth/TokenManager';
import type { ISecureStorageAdapter } from '@/core/storage/SecureStorageAdapter';

function createInMemorySecureStorage(): ISecureStorageAdapter {
  const store = new Map<string, string>();
  return {
    getItem: async (key) => store.get(key) ?? null,
    setItem: async (key, value) => {
      store.set(key, value);
    },
    removeItem: async (key) => {
      store.delete(key);
    },
  };
}

describe('createAuthenticatedAxiosClient refresh flow', () => {
  it('uses single-flight refresh for concurrent 401 responses', async () => {
    const tokenManager = createTokenManager({ secureStorage: createInMemorySecureStorage() });
    await tokenManager.setTokens({ accessToken: 'old_access', refreshToken: 'old_refresh' });

    const refreshTokensFn = jest.fn(async () => {
      await new Promise((resolve) => setTimeout(resolve, 20));
      return { accessToken: 'new_access', refreshToken: 'new_refresh' };
    });
    tokenManager.setRefreshTokensFn(refreshTokensFn);

    const client = createAuthenticatedAxiosClient({
      baseUrl: 'https://dev.satib.test',
      tokenManager,
    });
    const mock = new MockAdapter(client, { delayResponse: 5 });

    let hitCount = 0;
    mock.onGet('/protected/resource').reply((config) => {
      hitCount += 1;
      if (hitCount <= 2) return [401, { message: 'unauthorized' }];
      expect(String(config.headers?.Authorization ?? '')).toBe('Bearer new_access');
      return [200, { ok: true }];
    });

    const [r1, r2] = await Promise.all([
      client.get('/protected/resource'),
      client.get('/protected/resource'),
    ]);

    expect(r1.status).toBe(200);
    expect(r2.status).toBe(200);
    expect(refreshTokensFn).toHaveBeenCalledTimes(1);
    expect(hitCount).toBe(4);
  });
});

