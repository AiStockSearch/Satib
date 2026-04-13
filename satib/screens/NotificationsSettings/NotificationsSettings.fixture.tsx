/* eslint-disable lingui/no-unlocalized-strings */
import { NavigationContainer } from '@react-navigation/native';
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { LinguiProvider } from '@/i18n/LinguiProvider';

import { NOTIFICATIONS_SETTINGS_INITIAL_ITEMS } from './NotificationsSettings.constants';
import { NotificationsSettingsView } from './NotificationsSettings.screen';
import type { NotificationsSettingsRow } from './NotificationsSettings.types';

function rowsFromItems(
  items: typeof NOTIFICATIONS_SETTINGS_INITIAL_ITEMS
): NotificationsSettingsRow[] {
  return [
    { kind: 'sectionHeader', id: 'section-local', title: 'Категории на устройстве' },
    ...items.map((item) => ({ kind: 'toggle' as const, item })),
  ];
}

function WithProviders({ children }: React.PropsWithChildren) {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <LinguiProvider>{children}</LinguiProvider>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default {
  Default: () => (
    <WithProviders>
      <NotificationsSettingsView
        descriptionColor="black"
        headerTitle="Настройки уведомлений"
        description="Настройте уведомления, чтобы получать только то, что важно именно вам!"
        rows={rowsFromItems(NOTIFICATIONS_SETTINGS_INITIAL_ITEMS)}
        bottomInset={0}
        onPressBack={() => undefined}
        onToggle={() => undefined}
      />
    </WithProviders>
  ),
  SomeEnabled: () => (
    <WithProviders>
      <NotificationsSettingsView
        descriptionColor="black"
        headerTitle="Настройки уведомлений"
        description="Настройте уведомления, чтобы получать только то, что важно именно вам!"
        rows={rowsFromItems(
          NOTIFICATIONS_SETTINGS_INITIAL_ITEMS.map((x) =>
            ['news', 'delivery', 'messages'].includes(x.id) ? { ...x, enabled: true } : x
          )
        )}
        bottomInset={0}
        onPressBack={() => undefined}
        onToggle={() => undefined}
      />
    </WithProviders>
  ),
};

