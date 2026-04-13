import React from 'react';
import { render, screen } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { EventBus } from '@/core/events';
import { AppCoreProvider } from '@/core/react/AppCoreProvider';
import { FamousProvider } from '@/core/react/contexts/FamousContext';
import { LinguiProvider } from '@/i18n/LinguiProvider';
import { AppRestyleProvider } from '@/theme/AppRestyleProvider';

import { AppBottomTabs } from './AppBottomTabs.connected';

const mockPinnedCount = jest.fn(() => 0);

jest.mock('@/features/favorites', () => ({
  useFavoritePinnedCount: () => mockPinnedCount(),
}));

jest.mock('expo-symbols', () => ({
  SymbolView: () => {
    const { View } = require('react-native') as typeof import('react-native');
    return <View testID='mock-symbol-view' />;
  },
}));

function renderWithProviders(ui: React.ReactElement) {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  const eventBus = new EventBus();
  return render(
    <QueryClientProvider client={qc}>
      <AppRestyleProvider forcedScheme='light'>
        <LinguiProvider>
          <SafeAreaProvider>
            <AppCoreProvider eventBus={eventBus}>
              <FamousProvider>{ui}</FamousProvider>
            </AppCoreProvider>
          </SafeAreaProvider>
        </LinguiProvider>
      </AppRestyleProvider>
    </QueryClientProvider>
  );
}

describe('AppBottomTabs connected — бейдж избранного', () => {
  beforeEach(() => {
    mockPinnedCount.mockReturnValue(0);
  });

  it('не показывает числовой бейдж при нулевом счётчике', () => {
    renderWithProviders(
      <AppBottomTabs
        activeTab='Home'
        onTabPress={() => undefined}
        onCtaPress={() => undefined}
        unreadChats={false}
      />
    );
    expect(screen.queryByTestId('bottom-tab-Favorites-badge-count')).toBeNull();
  });

  it('показывает счётчик из useFavoritePinnedCount', () => {
    mockPinnedCount.mockReturnValue(3);
    renderWithProviders(
      <AppBottomTabs
        activeTab='Home'
        onTabPress={() => undefined}
        onCtaPress={() => undefined}
        unreadChats={false}
      />
    );
    expect(screen.getByTestId('bottom-tab-Favorites-badge-count').props.children).toBe('3');
  });
});
