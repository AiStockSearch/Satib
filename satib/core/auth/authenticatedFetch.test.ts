import { createAuthenticatedFetch, type RefreshableTokenManager } from './authenticatedFetch';

describe('authenticatedFetch', () => {
  it('добавляет Authorization и делает refresh+retry один раз на 401', async () => {
    const fetchFn = jest.fn()
      .mockResolvedValueOnce({
        status: 401,
      } as Response)
      .mockResolvedValueOnce({
        status: 200,
      } as Response);

    let token = 'old_access';
    const tokenManager: RefreshableTokenManager = {
      getAccessToken: () => token,
      refreshAccessToken: jest.fn(async () => {
        token = 'new_access';
        return token;
      }),
    };

    const authFetch = createAuthenticatedFetch({
      tokenManager,
      fetchFn: fetchFn as unknown as typeof fetch,
    });

    const res = await authFetch('https://example.com', { method: 'GET' });
    expect(res.status).toBe(200);

    expect(fetchFn).toHaveBeenCalledTimes(2);
    expect(tokenManager.refreshAccessToken).toHaveBeenCalledTimes(1);

    const firstCallInit = fetchFn.mock.calls[0][1] as RequestInit;
    const secondCallInit = fetchFn.mock.calls[1][1] as RequestInit;

    expect((firstCallInit.headers as Record<string, string>).Authorization).toBe('Bearer old_access');
    expect((secondCallInit.headers as Record<string, string>).Authorization).toBe('Bearer new_access');
  });

  it('на втором 401 не делает повторный refresh', async () => {
    const fetchFn = jest
      .fn()
      .mockResolvedValueOnce({ status: 401 } as Response)
      .mockResolvedValueOnce({ status: 401 } as Response);

    let token = 'old_access';
    const tokenManager: RefreshableTokenManager = {
      getAccessToken: () => token,
      refreshAccessToken: jest.fn(async () => {
        token = 'new_access';
        return token;
      }),
    };

    const authFetch = createAuthenticatedFetch({
      tokenManager,
      fetchFn: fetchFn as unknown as typeof fetch,
    });

    const res = await authFetch('https://example.com', { method: 'GET' });
    expect(res.status).toBe(401);
    expect(tokenManager.refreshAccessToken).toHaveBeenCalledTimes(1);
  });

  it('если refreshAccessToken падает, возвращает исходный 401', async () => {
    const fetchFn = jest.fn().mockResolvedValueOnce({ status: 401 } as Response);

    const tokenManager: RefreshableTokenManager = {
      getAccessToken: () => 'old_access',
      refreshAccessToken: jest.fn().mockRejectedValue(new Error('refresh fail')),
    };

    const authFetch = createAuthenticatedFetch({
      tokenManager,
      fetchFn: fetchFn as unknown as typeof fetch,
    });
    const res = await authFetch('https://example.com', { method: 'GET' });

    expect(res.status).toBe(401);
    expect(fetchFn).toHaveBeenCalledTimes(1);
    expect(tokenManager.refreshAccessToken).toHaveBeenCalledTimes(1);
  });

  it('в cookie-режиме не добавляет Authorization header', async () => {
    const prev = process.env.EXPO_PUBLIC_AUTH_TRANSPORT;
    process.env.EXPO_PUBLIC_AUTH_TRANSPORT = 'cookie';
    try {
      const fetchFn = jest.fn().mockResolvedValueOnce({ status: 200 } as Response);
      const tokenManager: RefreshableTokenManager = {
        getAccessToken: () => 'should_not_be_used',
        refreshAccessToken: jest.fn(async () => 'never'),
      };

      const authFetch = createAuthenticatedFetch({
        tokenManager,
        fetchFn: fetchFn as unknown as typeof fetch,
      });
      const res = await authFetch('https://example.com', { method: 'GET' });
      expect(res.status).toBe(200);
      const init = fetchFn.mock.calls[0][1] as RequestInit;
      expect((init.headers as Record<string, string>).Authorization).toBeUndefined();
    } finally {
      process.env.EXPO_PUBLIC_AUTH_TRANSPORT = prev;
    }
  });
});

