import { createAppQueryClient } from '@/api/reactQuery/queryClient';
import { EventBus } from '@/core/events';
import {
  FavoriteAuthSessionCleanup,
  FavoritePinnedServerReconcileOnAuth,
  FavoriteReconcileEventBridge,
  FavoriteRemoteSyncProvider,
} from '@/core/favorites';
import { ConsoleLogger } from '@/core/logger';
import { NotificationSessionCleanup, PushNotificationsRuntime } from '@/core/notifications';
import { AppCoreProvider } from '@/core/react/AppCoreProvider';
import { FamousProvider } from '@/core/react/contexts/FamousContext';
import { MarketProvider } from '@/core/react/contexts/MarketContext';
import { SearchProvider } from '@/core/react/contexts/SearchContext';
import { WalletProvider } from '@/core/react/contexts/WalletContext';
import { AppRestyleProvider } from '@/theme';
import { registerExpoNotificationHandler } from '@/utils/notificationsBootstrap';
import { AppAuthRuntime, ChatsQuerySyncBridge, NotificationQueryInvalidationBridge, ThemedAppShell } from '@/wrapper/AppAuthRuntime';
import { AppChatSocketBridge } from '@/wrapper/AppChatSocketBridge';
import { Toasts } from '@backpackapp-io/react-native-toast';
import { QueryClientProvider } from '@tanstack/react-query';
import React, { useEffect, useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { LanguageProvider } from '../i18n/LanguageContext';
import { LinguiProvider } from '../i18n/LinguiProvider';
import { AuthProvider } from '../navigation/auth/AuthContext';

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
                        <AppChatSocketBridge />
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
