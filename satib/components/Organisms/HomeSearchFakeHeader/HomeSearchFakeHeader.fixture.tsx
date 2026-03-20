import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { LinguiProvider } from '@/i18n/LinguiProvider';

import { HomeSearchFakeHeader } from './HomeSearchFakeHeader';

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
    <WithI18n title='Главная' onPressMenu={() => undefined} onPressNotifications={() => undefined} />
  ),
  CustomPlaceholder: () => (
    <WithI18n
      title='Дом'
      searchPlaceholder='Искать объекты…'
      onPressSearch={() => undefined}
      onPressMenu={() => undefined}
      onPressNotifications={() => undefined}
    />
  ),
};
