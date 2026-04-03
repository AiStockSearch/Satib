import React, { act, useEffect, useState } from 'react';
import { Text } from 'react-native';
import { render, waitFor } from '@testing-library/react-native';

import { AuthProvider, useAuth } from '../navigation/auth/AuthContext';

import { EventBus } from '@/core/events';
import {
  createAuthenticatedFetch,
  createTokenManager,
  type RefreshTokensFn,
  type TokenManager,
} from '@/core/auth';
import { type ISecureStorageAdapter } from '@/core/storage';

function AuthStateProbe({ signInOnMount }: { signInOnMount: boolean }) {
  const { isSignedIn, signIn } = useAuth();

  useEffect(() => {
    if (signInOnMount) signIn();
  }, [signIn, signInOnMount]);

  return <Text testID='auth-state'>{isSignedIn ? 'signed-in' : 'signed-out'}</Text>;
}

function AuthRuntimeWiring({
  tokenManager,
  eventBus,
}: {
  tokenManager: TokenManager;
  eventBus: EventBus;
}) {
  const { signOut } = useAuth();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const unsubscribe = eventBus.on('auth:unauthorized', () => {
      signOut();
    });

    tokenManager.setOnUnauthorized(({ reason }) => {
      eventBus.emit('auth:unauthorized', { reason });
    });

    setReady(true);
    return unsubscribe;
  }, [eventBus, signOut, tokenManager]);

  if (!ready) return null;
  return null;
}

function AuthBootstrapHarness({ tokenManager }: { tokenManager: TokenManager }) {
  const { signIn, signOut } = useAuth();

  useEffect(() => {
    let cancelled = false;

    void (async () => {
      try {
        await tokenManager.hydrateFromSecureStore();
        if (!tokenManager.getAccessToken()) {
          if (!cancelled) signOut();
          return;
        }

        await tokenManager.refreshAccessToken();
        if (!cancelled) signIn();
      } catch {
        if (!cancelled) signOut();
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [tokenManager, signIn, signOut]);

  return null;
}

describe('Auth runtime integration (refresh-fail -> logout)', () => {
  it('refresh-fail приводит к logout (auth:unauthorized -> signOut)', async () => {
    const secureStoreMap = new Map<string, string>();
    const secureStorage: ISecureStorageAdapter = {
      getItem: async (key) => secureStoreMap.get(key) ?? null,
      setItem: async (key, value) => {
        secureStoreMap.set(key, value);
      },
      removeItem: async (key) => {
        secureStoreMap.delete(key);
      },
    };

    const eventBus = new EventBus();
    const tokenManager = createTokenManager({ secureStorage });

    const refreshTokensFn: RefreshTokensFn = jest.fn(async () => {
      throw new Error('refresh-failed');
    });

    const fetchFn = jest.fn(async () => ({ status: 401 } as Response));

    const authFetch = createAuthenticatedFetch({
      tokenManager,
      fetchFn: fetchFn as unknown as typeof fetch,
    });

    const { getByTestId } = render(
      <AuthProvider>
        <AuthRuntimeWiring tokenManager={tokenManager} eventBus={eventBus} />
        <AuthStateProbe signInOnMount />
      </AuthProvider>,
    );

    await waitFor(() => {
      expect(getByTestId('auth-state').props.children).toBe('signed-in');
    });

    await tokenManager.setTokens({ accessToken: 'old_access', refreshToken: 'old_refresh' });
    tokenManager.setRefreshTokensFn(refreshTokensFn);

    const res = await act(async () => {
      return authFetch('https://example.com', { method: 'GET' });
    });
    expect(res.status).toBe(401);
    expect(refreshTokensFn).toHaveBeenCalledTimes(1);

    await waitFor(() => {
      expect(getByTestId('auth-state').props.children).toBe('signed-out');
    });
  });

  it('transient refresh error не приводит к logout', async () => {
    const secureStoreMap = new Map<string, string>();
    const secureStorage: ISecureStorageAdapter = {
      getItem: async (key) => secureStoreMap.get(key) ?? null,
      setItem: async (key, value) => {
        secureStoreMap.set(key, value);
      },
      removeItem: async (key) => {
        secureStoreMap.delete(key);
      },
    };

    const eventBus = new EventBus();
    const tokenManager = createTokenManager({ secureStorage });

    const timeoutError = Object.assign(new Error('timeout exceeded'), { code: 'ECONNABORTED' });
    const refreshTokensFn: RefreshTokensFn = jest.fn(async () => {
      throw timeoutError;
    });

    const fetchFn = jest.fn(async () => ({ status: 401 } as Response));

    const authFetch = createAuthenticatedFetch({
      tokenManager,
      fetchFn: fetchFn as unknown as typeof fetch,
    });

    const { getByTestId } = render(
      <AuthProvider>
        <AuthRuntimeWiring tokenManager={tokenManager} eventBus={eventBus} />
        <AuthStateProbe signInOnMount />
      </AuthProvider>,
    );

    await waitFor(() => {
      expect(getByTestId('auth-state').props.children).toBe('signed-in');
    });

    await tokenManager.setTokens({ accessToken: 'old_access', refreshToken: 'old_refresh' });
    tokenManager.setRefreshTokensFn(refreshTokensFn);

    const res = await act(async () => {
      return authFetch('https://example.com', { method: 'GET' });
    });
    expect(res.status).toBe(401);

    await waitFor(() => {
      expect(getByTestId('auth-state').props.children).toBe('signed-in');
    });
    expect(tokenManager.getAccessToken()).toBe('old_access');
  });

  it('cold start with stored tokens and successful refresh signs user in', async () => {
    const secureStoreMap = new Map<string, string>([
      ['carelink.secure.accessToken', 'stored_access'],
      ['carelink.secure.refreshToken', 'stored_refresh'],
      ['carelink.secure.authSessionRealm', 'site'],
    ]);
    const secureStorage: ISecureStorageAdapter = {
      getItem: async (key) => secureStoreMap.get(key) ?? null,
      setItem: async (key, value) => {
        secureStoreMap.set(key, value);
      },
      removeItem: async (key) => {
        secureStoreMap.delete(key);
      },
    };

    const tokenManager = createTokenManager({ secureStorage });
    const refreshTokensFn: RefreshTokensFn = jest.fn(async () => ({
      accessToken: 'new_access',
      refreshToken: 'new_refresh',
    }));
    tokenManager.setRefreshTokensFn(refreshTokensFn);

    const { getByTestId } = render(
      <AuthProvider>
        <AuthBootstrapHarness tokenManager={tokenManager} />
        <AuthStateProbe signInOnMount={false} />
      </AuthProvider>,
    );

    await waitFor(() => {
      expect(getByTestId('auth-state').props.children).toBe('signed-in');
    });
    expect(refreshTokensFn).toHaveBeenCalledTimes(1);
    expect(tokenManager.getAccessToken()).toBe('new_access');
  });

  it('cold start without token signs user out', async () => {
    const secureStorage: ISecureStorageAdapter = {
      getItem: async () => null,
      setItem: async () => {},
      removeItem: async () => {},
    };

    const tokenManager = createTokenManager({ secureStorage });
    tokenManager.setRefreshTokensFn(async () => ({
      accessToken: 'should_not_happen',
      refreshToken: 'should_not_happen',
    }));

    const { getByTestId } = render(
      <AuthProvider>
        <AuthBootstrapHarness tokenManager={tokenManager} />
        <AuthStateProbe signInOnMount={false} />
      </AuthProvider>,
    );

    await waitFor(() => {
      expect(getByTestId('auth-state').props.children).toBe('signed-out');
    });
  });

  it('cold start survives transient secure storage read failure via retry', async () => {
    let callIndex = 0;
    const secureStorage: ISecureStorageAdapter = {
      getItem: async (key) => {
        callIndex += 1;
        if (callIndex <= 3) {
          throw new Error('secure store not ready');
        }
        if (String(key).includes('accessToken')) return 'stored_access';
        if (String(key).includes('refreshToken')) return 'stored_refresh';
        if (String(key).includes('authSessionRealm')) return 'site';
        return null;
      },
      setItem: async () => {},
      removeItem: async () => {},
    };

    const tokenManager = createTokenManager({ secureStorage });
    const refreshTokensFn: RefreshTokensFn = jest.fn(async () => ({
      accessToken: 'new_access_after_retry',
      refreshToken: 'new_refresh_after_retry',
    }));
    tokenManager.setRefreshTokensFn(refreshTokensFn);

    const { getByTestId } = render(
      <AuthProvider>
        <AuthBootstrapHarness tokenManager={tokenManager} />
        <AuthStateProbe signInOnMount={false} />
      </AuthProvider>,
    );

    await waitFor(() => {
      expect(getByTestId('auth-state').props.children).toBe('signed-in');
    });
    expect(refreshTokensFn).toHaveBeenCalledTimes(1);
  });
});

