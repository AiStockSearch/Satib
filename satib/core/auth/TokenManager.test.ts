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
});

