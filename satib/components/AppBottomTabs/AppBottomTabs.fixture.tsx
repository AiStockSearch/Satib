import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AppBottomTabsView } from './AppBottomTabs.view';
import type { AppTabKey } from './AppBottomTabs.types';

export default {
  HomeActive: () => (
    <SafeAreaProvider>
      <AppBottomTabsView
        activeTab='Home'
        onTabPress={() => undefined}
        onCtaPress={() => undefined}
        ctaAccessibilityLabel='Разместить объявление'
      />
    </SafeAreaProvider>
  ),
  ChatsActiveWithBadge: () => {
    const [activeTab, setActiveTab] = React.useState<AppTabKey>('Chats');
    return (
      <SafeAreaProvider>
        <AppBottomTabsView
          activeTab={activeTab}
          chatsIconBadge={{
            kind: 'dot',
            accessibilityLabel: 'Чаты, новые сообщения',
          }}
          onTabPress={(tab: AppTabKey) => setActiveTab(tab)}
          onCtaPress={() => undefined}
          ctaAccessibilityLabel='Разместить объявление'
        />
      </SafeAreaProvider>
    );
  },
};
