import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { LinguiProvider } from '@/i18n/LinguiProvider';

import { HomeSearchFakeHeader } from './HomeSearchFakeHeader';
import { Alert } from 'react-native';


function WithI18n(props: React.ComponentProps<typeof HomeSearchFakeHeader>) {
  return (
    <SafeAreaProvider>
      <LinguiProvider>
        <HomeSearchFakeHeader {...props} />
      </LinguiProvider>
    </SafeAreaProvider>
  );
}

export default {
  Default: () => (
    <WithI18n title='Главная'
      searchPlaceholder='Поиск...'
      onPressSearch={() => Alert.alert('Search')}
      onPressMenu={() => Alert.alert('Menu')}
      onPressNotifications={() => Alert.alert('Notifications')}
    />
  ),
  CustomPlaceholder: () => (
    <WithI18n
      title='Дом'
      searchPlaceholder='Искать объекты…'
      onPressSearch={() => Alert.alert('Search')}
      onPressMenu={() => Alert.alert('Menu')}
      onPressNotifications={() => Alert.alert('Notifications')}
    />
  ),
};
