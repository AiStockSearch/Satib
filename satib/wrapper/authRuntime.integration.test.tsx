import React, { act, useEffect, useState } from 'react';
import { Text } from 'react-native';
import { render, waitFor } from '@testing-library/react-native';

import { AuthProvider, useAuth } from '../navigation/auth/AuthContext';

import { EventBus } from '@/core/events/EventBus';
import { createAuthenticatedFetch } from '@/core/auth/authenticatedFetch';
import {
  createTokenManager,
  type RefreshTokensFn,
  type TokenManager,
} from '@/core/auth/TokenManager';
import { type ISecureStorageAdapter } from '@/core/storage/SecureStorageAdapter';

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
});

