import { registerExpoNotificationHandler } from '@/utils/notificationsBootstrap';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { LanguageProvider } from '../i18n/LanguageContext';
import { LinguiProvider } from '../i18n/LinguiProvider';
import { AuthProvider } from '../navigation/auth/AuthContext';
import React, { useEffect, useMemo } from 'react';
import { EventBus } from '@/core/events/EventBus';
import { tokenManager } from '@/core/auth/TokenManager';
import { useAuth } from '../navigation/auth/AuthContext';
import { AppCoreProvider } from '@/core/react/AppCoreProvider';
import { FamousProvider } from '@/core/react/contexts/FamousContext';
import { SearchProvider } from '@/core/react/contexts/SearchContext';
import { WalletProvider } from '@/core/react/contexts/WalletContext';
import { Toasts } from '@backpackapp-io/react-native-toast';
import { QueryClientProvider } from '@tanstack/react-query';
import { createAppQueryClient } from '@/api/reactQuery/queryClient';
import { authApi } from '@/api/auth/authApi';
import { getAuthTransport, getSatibServerBaseUrl } from '@/api/config';
import { cookieSessionManager } from '@/core/auth/CookieSessionManager';
import { ConsoleLogger } from '@/core/logger/ConsoleLogger';
import { PushNotificationsRuntime } from '@/core/notifications';

import { AppRestyleProvider } from '@/theme';
import { HOME_HEADER_CHROME_BG } from '../screens/Home/Home.screen';
function AppAuthRuntime({ eventBus }: { eventBus: EventBus }): null {
  const { signIn, signOut } = useAuth();
  const logger = useMemo(
    () =>
      new ConsoleLogger({
        debugEnabled: __DEV__,
        prefix: '[auth.cookie]',
      }),
    []
  );

  useEffect(() => {
    if (getAuthTransport() === 'cookie') {
      let disposed = false;

      const bootstrapCookieSession = async () => {
        const baseUrl = getSatibServerBaseUrl();
        if (!baseUrl) return;

        try {
          const snapshot = await cookieSessionManager.getAuthSnapshot(baseUrl);
          if (disposed) return;

          logger.info('cookie.session.bootstrap', {
            baseUrl,
            isAuthorized: snapshot.isAuthorized,
            matchedCookieNames: snapshot.matchedCookieNames,
            allCookieNamesCount: snapshot.allCookieNames.length,
          });

          if (snapshot.isAuthorized) {
            signIn();
          } else {
            signOut();
          }
        } catch (error) {
          if (disposed) return;
          logger.error('cookie.session.bootstrap.error', {
            baseUrl,
            message: error instanceof Error ? error.message : 'Failed to read cookie jar',
          });
          signOut();
        }
      };

      void bootstrapCookieSession();

      // Cookie mode: TokenManager refresh/hydration is not used.
      const unsubscribe = eventBus.on('auth:unauthorized', () => {
        signOut();
      });
      return () => {
        disposed = true;
        unsubscribe();
      };
    }

    const unsubscribe = eventBus.on('auth:unauthorized', () => {
      signOut();
    });

    tokenManager.setOnUnauthorized(({ reason }) => {
      eventBus.emit('auth:unauthorized', { reason });
    });

    tokenManager.setRefreshTokensFn(async ({ refreshToken }) => {
      return await authApi.refreshTokens({ refreshToken });
    });

    // Гидратация токенов в RAM из SecureStore для дальнейших запросов.
    void tokenManager.hydrateFromSecureStore().catch(() => {
      // Если SecureStore недоступен/битый, TokenManager просто останется без токенов.
    });

    return () => {
      unsubscribe();
    };
  }, [eventBus, logger, signIn, signOut]);

  return null;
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
          <QueryClientProvider client={queryClient}>
            <AuthProvider>
              <LanguageProvider>
                <LinguiProvider>
                  <PushNotificationsRuntime />
                  {disableCoreProvider ? (
                    <>
                      {children}
                      <Toasts extraInsets={{ bottom: 4 }} />
                    </>
                  ) : (
                    <AppCoreProvider eventBus={eventBus}>
                      <AppAuthRuntime eventBus={eventBus} />
                      <WalletProvider>
                        <SearchProvider>
                          <FamousProvider>
                            {children}
                            <Toasts extraInsets={{ bottom: 4 }} />
                          </FamousProvider>
                        </SearchProvider>
                      </WalletProvider>
                    </AppCoreProvider>
                  )}
                </LinguiProvider>
              </LanguageProvider>
            </AuthProvider>
          </QueryClientProvider>
        </AppRestyleProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  gestureRoot: { flex: 1,backgroundColor: HOME_HEADER_CHROME_BG },
});
