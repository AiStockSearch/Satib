import { registerExpoNotificationHandler } from '@/utils/notificationsBootstrap';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { LanguageProvider } from '../i18n/LanguageContext';
import { LinguiProvider } from '../i18n/LinguiProvider';
import { AuthProvider } from '../navigation/auth/AuthContext';
import React, { useEffect, useMemo } from 'react';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { EventBus } from '@/core/events';
import { tokenManager } from '@/core/auth';
import { useAuth } from '../navigation/auth/AuthContext';
import { showBriefHintToast } from '@/components/Molecules/BriefHintToast/briefHintToast';
import { AppCoreProvider } from '@/core/react/AppCoreProvider';
import { FamousProvider } from '@/core/react/contexts/FamousContext';
import {
  FavoriteAuthSessionCleanup,
  FavoritePinnedServerReconcileOnAuth,
  FavoriteReconcileEventBridge,
  FavoriteRemoteSyncProvider,
} from '@/core/favorites';
import { SearchProvider } from '@/core/react/contexts/SearchContext';
import { WalletProvider } from '@/core/react/contexts/WalletContext';
import { MarketProvider } from '@/core/react/contexts/MarketContext';
import { ConsoleLogger } from '@/core/logger';
import { Toasts } from '@backpackapp-io/react-native-toast';
import { QueryClientProvider } from '@tanstack/react-query';
import { useDebouncedNotificationQueryInvalidation } from '@/api/notification/useDebouncedNotificationQueryInvalidation';
import { useChatsQuerySyncOnChatEvents } from '@/api/chats';
import { createAppQueryClient } from '@/api/reactQuery/queryClient';
import { authApi } from '@/api/auth/authApi';
import { NotificationSessionCleanup, PushNotificationsRuntime } from '@/core/notifications';

import { AppRestyleProvider, type AppRestyleTheme } from '@/theme';

const authBootstrapLogger = new ConsoleLogger({
  debugEnabled: __DEV__,
  prefix: '[authBootstrap]',
});

function AppAuthRuntime({ eventBus }: { eventBus: EventBus }): null {
  const { i18n } = useLingui();
  const { signIn, signOut } = useAuth();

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

        try {
          authBootstrapLogger.debug('bootstrap.refresh.start');
          await tokenManager.refreshAccessToken();
          authBootstrapLogger.debug('bootstrap.refresh.success');
        } catch {
          authBootstrapLogger.debug('bootstrap.refresh.failed.transient_or_non_terminal');
          // Keep current signed-in state for transient network/bootstrap failures.
          // If backend explicitly rejects the session later, onUnauthorized will drive sign-out.
        }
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
      unsubscribe();
    };
  }, [eventBus, i18n, signIn, signOut]);

  return null;
}

function NotificationQueryInvalidationBridge(): null {
  useDebouncedNotificationQueryInvalidation();
  return null;
}

function ChatsQuerySyncBridge(): null {
  useChatsQuerySyncOnChatEvents();
  return null;
}

function ThemedAppShell({ children }: { children: React.ReactNode }) {
  const { colors } = useTheme<AppRestyleTheme>();
  const surface = useMemo(
    () => StyleSheet.create({ root: { flex: 1, backgroundColor: colors.backgroundRegular } }).root,
    [colors.backgroundRegular],
  );
  return <View style={surface}>{children}</View>;
}

export const AppWrapper = ({
  children,
  disableCoreProvider = false,
  /** Зафиксировать светлую/тёмную Restyle-тему (Cosmos, тесты). */
  restyleScheme,
}: {
  children: React.ReactNode;
  disableCoreProvider?: boolean;
  restyleScheme?: 'light' | 'dark';
}) => {
  const eventBus = useMemo(() => new EventBus(), []);
  const queryClient = useMemo(() => createAppQueryClient(), []);

  useEffect(() => {
    void registerExpoNotificationHandler();
  }, []);

  return (
    <GestureHandlerRootView style={styles.gestureRoot}>
      <SafeAreaProvider>
        <AppRestyleProvider forcedScheme={restyleScheme}>
          <ThemedAppShell>
            <QueryClientProvider client={queryClient}>
              <AuthProvider>
                <LanguageProvider>
                  <LinguiProvider>
                    <NotificationSessionCleanup />
                    <PushNotificationsRuntime eventBus={eventBus} />
                    {disableCoreProvider ? (
                      <>
                        {children}
                        <Toasts extraInsets={{ bottom: 4 }} />
                      </>
                    ) : (
                      <AppCoreProvider eventBus={eventBus}>
                        <AppAuthRuntime eventBus={eventBus} />
                        <NotificationQueryInvalidationBridge />
                        <ChatsQuerySyncBridge />
                        <WalletProvider>
                          <MarketProvider>
                            <SearchProvider>
                              <FamousProvider>
                                <FavoriteRemoteSyncProvider>
                                  <FavoritePinnedServerReconcileOnAuth />
                                  <FavoriteAuthSessionCleanup />
                                  <FavoriteReconcileEventBridge />
                                  {children}
                                  <Toasts extraInsets={{ bottom: 4 }} />
                                </FavoriteRemoteSyncProvider>
                              </FamousProvider>
                            </SearchProvider>
                          </MarketProvider>
                        </WalletProvider>
                      </AppCoreProvider>
                    )}
                  </LinguiProvider>
                </LanguageProvider>
              </AuthProvider>
            </QueryClientProvider>
          </ThemedAppShell>
        </AppRestyleProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  gestureRoot: { flex: 1 },
});
