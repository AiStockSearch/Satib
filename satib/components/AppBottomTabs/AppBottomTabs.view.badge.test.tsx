import React from 'react';
import { render, screen } from '@testing-library/react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { AppRestyleProvider } from '@/theme/AppRestyleProvider';

import { AppBottomTabsView } from './AppBottomTabs.view';

jest.mock('expo-symbols', () => ({
  SymbolView: () => {
    const { View } = require('react-native') as typeof import('react-native');
    return <View testID='mock-symbol-view' />;
  },
}));

function renderTabs(ui: React.ReactElement) {
  return render(
    <AppRestyleProvider forcedScheme='light'>
      <LinguiProvider>
        <SafeAreaProvider>{ui}</SafeAreaProvider>
      </LinguiProvider>
    </AppRestyleProvider>
  );
}

describe('AppBottomTabsView — бейджи', () => {
  it('показывает число на табе «Избранное» при favoritesIconBadge', () => {
    renderTabs(
      <AppBottomTabsView
        activeTab='Home'
        onTabPress={() => undefined}
        onCtaPress={() => undefined}
        ctaAccessibilityLabel='cta'
        favoritesIconBadge={{
          kind: 'count',
          count: 4,
          accessibilityLabel: 'В избранном четыре',
        }}
      />
    );
    expect(screen.getByTestId('bottom-tab-Favorites-badge-count').props.children).toBe('4');
  });

  it('показывает «99+» при count > 99', () => {
    renderTabs(
      <AppBottomTabsView
        activeTab='Home'
        onTabPress={() => undefined}
        onCtaPress={() => undefined}
        ctaAccessibilityLabel='cta'
        favoritesIconBadge={{
          kind: 'count',
          count: 100,
          accessibilityLabel: 'Много',
        }}
      />
    );
    expect(screen.getByTestId('bottom-tab-Favorites-badge-count').props.children).toBe('99+');
  });

  it('рендерит точку на «Чаты» при chatsIconBadge dot', () => {
    renderTabs(
      <AppBottomTabsView
        activeTab='Home'
        onTabPress={() => undefined}
        onCtaPress={() => undefined}
        ctaAccessibilityLabel='cta'
        chatsIconBadge={{ kind: 'dot', accessibilityLabel: 'Новые сообщения' }}
      />
    );
    expect(screen.getByTestId('bottom-tab-Chats-badge-dot')).toBeTruthy();
  });
});
