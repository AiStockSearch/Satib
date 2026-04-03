import { createTokenManager, type RefreshTokensFn } from '@/core/auth/TokenManager';

describe('TokenManager', () => {
  function createMockSecureStorage() {
    return {
      getItem: jest.fn<Promise<string | null>, [string]>().mockResolvedValue(null),
      setItem: jest.fn<Promise<void>, [string, string]>().mockResolvedValue(undefined),
      removeItem: jest.fn<Promise<void>, [string]>().mockResolvedValue(undefined),
    };
  }

  it('использует single-flight для параллельных refreshAccessToken', async () => {
    const secureStorage = createMockSecureStorage();
    const manager = createTokenManager({ secureStorage });

    await manager.setTokens({ accessToken: 'old_access', refreshToken: 'old_refresh' });

    let resolveRefresh: ((v: { accessToken: string; refreshToken?: string }) => void) | undefined;
    const refreshFn: RefreshTokensFn = jest.fn(() => {
      return new Promise<{ accessToken: string; refreshToken?: string }>((resolve) => {
        resolveRefresh = resolve;
      });
    });
    manager.setRefreshTokensFn(refreshFn);

    const p1 = manager.refreshAccessToken();
    const p2 = manager.refreshAccessToken();

    expect(refreshFn).toHaveBeenCalledTimes(1);

    if (!resolveRefresh) {
      throw new Error('refresh resolver is not initialized');
    }
    resolveRefresh({ accessToken: 'new_access', refreshToken: 'new_refresh' });

    const [r1, r2] = await Promise.all([p1, p2]);
    expect(r1).toBe('new_access');
    expect(r2).toBe('new_access');
  });

  it('refresh-fail вызывает clearTokens и onUnauthorized', async () => {
    const secureStorage = createMockSecureStorage();
    const manager = createTokenManager({ secureStorage });

    await manager.setTokens({ accessToken: 'old_access', refreshToken: 'old_refresh' });

    const onUnauthorized = jest.fn();
    manager.setOnUnauthorized(onUnauthorized);

    const refreshFn: RefreshTokensFn = jest.fn(async () => {
      throw new Error('refresh failed');
    });
    manager.setRefreshTokensFn(refreshFn);

    await expect(manager.refreshAccessToken()).rejects.toThrow('refresh failed');

    expect(onUnauthorized).toHaveBeenCalledTimes(1);
    expect(onUnauthorized).toHaveBeenCalledWith({ reason: 'refresh_failed' });
    expect(secureStorage.removeItem).toHaveBeenCalled();
  });

  it('transient refresh error не вызывает clearTokens и onUnauthorized', async () => {
    const secureStorage = createMockSecureStorage();
    const manager = createTokenManager({ secureStorage });

    await manager.setTokens({ accessToken: 'old_access', refreshToken: 'old_refresh' });

    const onUnauthorized = jest.fn();
    manager.setOnUnauthorized(onUnauthorized);

    const timeoutError = Object.assign(new Error('timeout exceeded'), { code: 'ECONNABORTED' });
    const refreshFn: RefreshTokensFn = jest.fn(async () => {
      throw timeoutError;
    });
    manager.setRefreshTokensFn(refreshFn);

    await expect(manager.refreshAccessToken()).rejects.toThrow('timeout exceeded');

    expect(onUnauthorized).not.toHaveBeenCalled();
    expect(secureStorage.removeItem).not.toHaveBeenCalled();
    expect(manager.getAccessToken()).toBe('old_access');
  });

  it('clearTokens идемпотентен по onUnauthorized', async () => {
    const secureStorage = createMockSecureStorage();
    const manager = createTokenManager({ secureStorage });

    await manager.setTokens({ accessToken: 'old_access', refreshToken: 'old_refresh' });

    const onUnauthorized = jest.fn();
    manager.setOnUnauthorized(onUnauthorized);

    await manager.clearTokens('manual');
    await manager.clearTokens('manual_again');

    expect(onUnauthorized).toHaveBeenCalledTimes(1);
  });

  it('hydrateFromSecureStore ретраит чтение при временной ошибке', async () => {
    let callIndex = 0;
    const secureStorage = {
      getItem: jest.fn<Promise<string | null>, [string]>(async (key) => {
        callIndex += 1;
        if (callIndex <= 3) {
          throw new Error('secure store not ready');
        }
        if (key.includes('accessToken')) return 'access_after_retry';
        if (key.includes('refreshToken')) return 'refresh_after_retry';
        if (key.includes('authSessionRealm')) return 'site';
        return null;
      }),
      setItem: jest.fn<Promise<void>, [string, string]>().mockResolvedValue(undefined),
      removeItem: jest.fn<Promise<void>, [string]>().mockResolvedValue(undefined),
    };
    const manager = createTokenManager({ secureStorage });

    await expect(manager.hydrateFromSecureStore()).resolves.toBeUndefined();
    expect(manager.getAccessToken()).toBe('access_after_retry');
    expect(secureStorage.getItem).toHaveBeenCalledTimes(6);
  });

  it('hydrateFromSecureStore восстанавливает admin realm', async () => {
    const secureStorage = {
      getItem: jest.fn<Promise<string | null>, [string]>(async (key) => {
        if (key.includes('accessToken')) return 'access';
        if (key.includes('refreshToken')) return 'refresh';
        if (key.includes('authSessionRealm')) return 'admin';
        return null;
      }),
      setItem: jest.fn<Promise<void>, [string, string]>().mockResolvedValue(undefined),
      removeItem: jest.fn<Promise<void>, [string]>().mockResolvedValue(undefined),
    };
    const manager = createTokenManager({ secureStorage });

    await manager.hydrateFromSecureStore();
    expect(manager.getAuthSessionRealm()).toBe('admin');
  });
});

