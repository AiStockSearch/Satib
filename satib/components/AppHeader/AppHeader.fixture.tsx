import React, { useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AppHeader } from './AppHeader';

export default {
  Title: () => (
    <SafeAreaProvider>
      <AppHeader title='Экран' />
    </SafeAreaProvider>
  ),
  WithBack: () => (
    <SafeAreaProvider>
      <AppHeader title='Детали' canGoBack onPressBack={() => undefined} />
    </SafeAreaProvider>
  ),
  WithActions: () => (
    <SafeAreaProvider>
      <AppHeader
        title='Главная'
        rightActions={[
          {
            key: 'bell',
            accessibilityLabel: 'Уведомления',
            icon: { ios: 'bell', android: 'notifications', web: 'notifications' } as const,
            badge: 'dot',
            onPress: () => undefined,
          },
          {
            key: 'bookmark',
            accessibilityLabel: 'Сохранённое',
            icon: { ios: 'bookmark', android: 'bookmark', web: 'bookmark' } as const,
            onPress: () => undefined,
          },
        ]}
      />
    </SafeAreaProvider>
  ),
  Search: () => {
    const [q, setQ] = useState('');

    return (
      <SafeAreaProvider>
        <AppHeader
          mode='search'
          title='Поиск'
          searchQuery={q}
          onChangeSearchQuery={setQ}
          searchPlaceholder='Поиск...'
        />
      </SafeAreaProvider>
    );
  },
};
