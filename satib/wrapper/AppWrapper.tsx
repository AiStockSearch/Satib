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

import { AppRestyleProvider } from '@/theme';

function AppAuthRuntime({ eventBus }: { eventBus: EventBus }): null {
  const { signOut } = useAuth();

  useEffect(() => {
    const unsubscribe = eventBus.on('auth:unauthorized', () => {
      signOut();
    });

    tokenManager.setOnUnauthorized(({ reason }) => {
      eventBus.emit('auth:unauthorized', { reason });
    });

    // Гидратация токенов в RAM из SecureStore для дальнейших запросов.
    void tokenManager.hydrateFromSecureStore().catch(() => {
      // Если SecureStore недоступен/битый, TokenManager просто останется без токенов.
    });

    return () => {
      unsubscribe();
    };
  }, [eventBus, signOut]);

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

  useEffect(() => {
    void registerExpoNotificationHandler();
  }, []);

  return (
    <GestureHandlerRootView style={styles.gestureRoot}>
      <SafeAreaProvider>
        <AppRestyleProvider forcedScheme={restyleScheme}>
          <AuthProvider>
            <LanguageProvider>
              <LinguiProvider>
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
        </AppRestyleProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  gestureRoot: { flex: 1 },
});
