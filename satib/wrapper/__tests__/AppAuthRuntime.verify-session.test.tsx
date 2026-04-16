import React, { act, useEffect } from 'react';
import { Text } from 'react-native';
import { render, waitFor } from '@testing-library/react-native';
import { EventBus } from '@/core/events';
import { tokenManager } from '@/core/auth';
import { AuthProvider, useAuth } from '@/navigation/auth/AuthContext';
import { AppAuthRuntime } from '@/wrapper/AppWrapper';
import type { VerifySessionResult } from '@/core/auth/verifySession.types';

const mockVerifySession = jest.fn<Promise<VerifySessionResult>, []>();
const mockCreateVerifySession = jest.fn(() => mockVerifySession);

jest.mock('@/core/auth/verifySession', () => ({
  createVerifySession: () => mockCreateVerifySession(),
}));

jest.mock('@/api/auth/authApi', () => ({
  authApi: {
    refreshTokens: jest.fn(async () => ({ accessToken: 'next_access', refreshToken: 'next_refresh' })),
  },
}));

jest.mock('@/api/users/usersApi', () => ({
  usersApi: {
    getMe: jest.fn(async () => ({ id: '1' })),
  },
}));

jest.mock('@/components/Molecules/BriefHintToast/briefHintToast', () => ({
  showBriefHintToast: jest.fn(),
}));

jest.mock('@lingui/react', () => ({
  useLingui: () => ({
    i18n: {
      _: (value: unknown) => String(value ?? ''),
    },
  }),
}));

function AuthStateProbe({ signInOnMount }: { signInOnMount: boolean }) {
  const { isSignedIn, signIn } = useAuth();

  useEffect(() => {
    if (signInOnMount) signIn();
  }, [signInOnMount, signIn]);

  return <Text testID='auth-state'>{isSignedIn ? 'signed-in' : 'signed-out'}</Text>;
}

describe('AppAuthRuntime verify-session integration', () => {
  beforeEach(async () => {
    jest.clearAllMocks();
    mockVerifySession.mockResolvedValue({ state: 'valid', reason: 'me_valid' });
    await tokenManager.setTokens({ accessToken: 'seed_access', refreshToken: 'seed_refresh' });
    jest.spyOn(tokenManager, 'hydrateFromSecureStore').mockImplementation(
      () => new Promise<void>(() => undefined)
    );
    jest.spyOn(tokenManager, 'getAccessToken').mockReturnValue('seed_access');
    jest.spyOn(tokenManager, 'refreshAccessToken').mockResolvedValue('seed_access');
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('signs out when verify returns blocked_or_revoked', async () => {
    mockVerifySession.mockResolvedValueOnce({ state: 'blocked_or_revoked', reason: 'me_blocked' });
    const eventBus = new EventBus();

    const { getByTestId } = render(
      <AuthProvider>
        <AppAuthRuntime eventBus={eventBus} />
        <AuthStateProbe signInOnMount />
      </AuthProvider>
    );

    await waitFor(() => {
      expect(getByTestId('auth-state').props.children).toBe('signed-in');
    });

    await act(async () => {
      eventBus.emit('auth:verify-required', {
        source: 'http_interceptor',
        reason: '401_after_retry',
        status: 401,
      });
    });

    await waitFor(() => {
      expect(getByTestId('auth-state').props.children).toBe('signed-out');
    });
  });

  it('keeps session when verify returns transient_failure', async () => {
    mockVerifySession.mockResolvedValueOnce({ state: 'transient_failure', reason: 'refresh_transient' });
    const eventBus = new EventBus();

    const { getByTestId } = render(
      <AuthProvider>
        <AppAuthRuntime eventBus={eventBus} />
        <AuthStateProbe signInOnMount />
      </AuthProvider>
    );

    await waitFor(() => {
      expect(getByTestId('auth-state').props.children).toBe('signed-in');
    });

    await act(async () => {
      eventBus.emit('auth:verify-required', {
        source: 'http_interceptor',
        reason: '401_after_retry',
        status: 401,
      });
    });

    await waitFor(() => {
      expect(getByTestId('auth-state').props.children).toBe('signed-in');
    });
  });

  it('signs out on bootstrap when refresh/me confirms blocked', async () => {
    mockVerifySession.mockResolvedValue({ state: 'blocked_or_revoked', reason: 'me_blocked' });
    jest.spyOn(tokenManager, 'hydrateFromSecureStore').mockResolvedValue(undefined);
    const eventBus = new EventBus();

    const { getByTestId } = render(
      <AuthProvider>
        <AppAuthRuntime eventBus={eventBus} />
        <AuthStateProbe signInOnMount={false} />
      </AuthProvider>
    );

    await waitFor(() => {
      expect(getByTestId('auth-state').props.children).toBe('signed-out');
    });
  });

  it('keeps signed in on bootstrap transient verification failure', async () => {
    mockVerifySession.mockResolvedValue({ state: 'transient_failure', reason: 'refresh_transient' });
    jest.spyOn(tokenManager, 'hydrateFromSecureStore').mockResolvedValue(undefined);
    const eventBus = new EventBus();

    const { getByTestId } = render(
      <AuthProvider>
        <AppAuthRuntime eventBus={eventBus} />
        <AuthStateProbe signInOnMount={false} />
      </AuthProvider>
    );

    await waitFor(() => {
      expect(getByTestId('auth-state').props.children).toBe('signed-in');
    });
  });
});
