import { authApi } from '@/api/auth/authApi';
import { useChatsQuerySyncOnChatEvents } from '@/api/chats';
import { setAuthInterceptorVerifyRequiredCallback } from '@/api/http/axiosClient';
import { useDebouncedNotificationQueryInvalidation } from '@/api/notification/useDebouncedNotificationQueryInvalidation';
import { usersApi } from '@/api/users/usersApi';
import { showBriefHintToast } from '@/components/Molecules/BriefHintToast/briefHintToast';
import { tokenManager } from '@/core/auth';
import { createVerifySession } from '@/core/auth/verifySession';
import { EventBus } from '@/core/events';
import { ConsoleLogger } from '@/core/logger';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { useTheme } from '@shopify/restyle';
import React, { useEffect, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useAuth } from '../navigation/auth/AuthContext';

import { type AppRestyleTheme } from '@/theme';

const authBootstrapLogger = new ConsoleLogger({
  debugEnabled: __DEV__,
  prefix: '[authBootstrap]',
});

export function AppAuthRuntime({ eventBus }: { eventBus: EventBus }): null {
  const { i18n } = useLingui();
  const { signIn, signOut } = useAuth();
  const verifySession = useMemo(
    () =>
      createVerifySession({
        refreshAccessToken: () => tokenManager.refreshAccessToken(),
        getMeStatus: async () => {
          await usersApi.getMe();
          return { state: 'valid' };
        },
      }),
    []
  )
  
  useEffect(() => {
    let cancelled = false;
    const unsubscribe = eventBus.on('auth:unauthorized', () => {
      authBootstrapLogger.debug('unauthorized.event.received');
      showBriefHintToast(i18n._(t`Сессия недействительна. Войдите снова.`));
      signOut();
    });

    tokenManager.setOnUnauthorized(({ reason }) => {
      authBootstrapLogger.debug('unauthorized.emit', { reason });
      eventBus.emit('auth:unauthorized', { reason });
    });

    setAuthInterceptorVerifyRequiredCallback(({ reason, status }) => {
      eventBus.emit('auth:verify-required', {
        source: 'http_interceptor',
        reason,
        status,
      });
    });

    const unsubscribeVerifyRequired = eventBus.on('auth:verify-required', async () => {
      const result = await verifySession();
      if (cancelled) return;
      if (result.state === 'blocked_or_revoked') {
        await tokenManager.clearTokens('session_revoked_or_blocked');
      }
    });

    tokenManager.setRefreshTokensFn(async ({ refreshToken }) => {
      return await authApi.refreshTokens({ refreshToken }, tokenManager.getAuthSessionRealm());
    });

    // Cold start auth bootstrap:
    // 1) hydrate RAM cache from SecureStore
    // 2) if access token exists, allow signed-in state immediately
    // 3) refresh runs best-effort in background; explicit unauthorized events will sign out
    void (async () => {
      try {
        authBootstrapLogger.debug('bootstrap.hydrate.start');
        await tokenManager.hydrateFromSecureStore();
        authBootstrapLogger.debug('bootstrap.hydrate.done');

        const hydratedAccessToken = tokenManager.getAccessToken();
        authBootstrapLogger.debug('bootstrap.hydrate.hasToken', {
          hasToken: !!hydratedAccessToken,
        });
        if (!hydratedAccessToken) {
          if (!cancelled) {
            authBootstrapLogger.debug('bootstrap.signOut.noToken');
            signOut();
          }
          return;
        }

        if (!cancelled) {
          authBootstrapLogger.debug('bootstrap.signIn.hydratedToken');
          signIn();
        }

        const bootstrapVerifyResult = await verifySession();
        if (cancelled) return;
        if (bootstrapVerifyResult.state === 'blocked_or_revoked') {
          authBootstrapLogger.debug('bootstrap.signOut.verifyBlocked', {
            reason: bootstrapVerifyResult.reason,
          });
          await tokenManager.clearTokens('session_revoked_or_blocked');
          return;
        }

        // verifySession already performs refresh + /me status check using single-flight.
        // Repeating refresh here creates an unnecessary duplicate network call on cold start.
        authBootstrapLogger.debug('bootstrap.verify.completed', {
          state: bootstrapVerifyResult.state,
          reason: bootstrapVerifyResult.reason,
        });
      } catch (error) {
        // If SecureStore is unavailable/corrupted, treat session as signed-out.
        if (!cancelled) {
          const message = error instanceof Error ? error.message : String(error);
          const code =
            error && typeof error === 'object' && 'code' in error
              ? String((error as { code?: unknown }).code)
              : 'unknown';
          authBootstrapLogger.debug('bootstrap.signOut.hydrateFailure', { code, message });
          signOut();
        }
      }
    })();

    return () => {
      cancelled = true;
      tokenManager.setOnUnauthorized(() => {});
      setAuthInterceptorVerifyRequiredCallback(undefined);
      unsubscribe();
      unsubscribeVerifyRequired();
    };
  }, [eventBus, i18n, signIn, signOut, verifySession]);

  return null;
}

export function NotificationQueryInvalidationBridge(): null {
  useDebouncedNotificationQueryInvalidation();
  return null;
}

export function ChatsQuerySyncBridge(): null {
  useChatsQuerySyncOnChatEvents();
  return null;
}

export function ThemedAppShell({ children }: { children: React.ReactNode }) {
  const { colors } = useTheme<AppRestyleTheme>();
  const surface = useMemo(
    () => StyleSheet.create({ root: { flex: 1, backgroundColor: colors.backgroundRegular } }).root,
    [colors.backgroundRegular],
  );
  return <View style={surface}>{children}</View>;
}
