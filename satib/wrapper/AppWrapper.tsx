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

export const AppWrapper = ({ children }: { children: React.ReactNode }) => {
  const eventBus = useMemo(() => new EventBus(), []);
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <LanguageProvider>
          <LinguiProvider>
            <AppCoreProvider eventBus={eventBus}>
              <AppAuthRuntime eventBus={eventBus} />
              <FamousProvider>{children}</FamousProvider>
            </AppCoreProvider>
          </LinguiProvider>
        </LanguageProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
};
