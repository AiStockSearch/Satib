/* eslint-disable lingui/no-unlocalized-strings */
/**
 * Smoke: Favorites integration fixture монтируется под провайдерами core без падений (wave SCX-W6).
 *
 * Важно: Favorites screen зависит от AppCoreProvider + SearchProvider + FamousProvider.
 * Здесь используем минимальный стек провайдеров (без полного AppWrapper), чтобы Jest оставался стабильным.
 */
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { EventBus } from '@/core/events';
import { FavoriteRemoteSyncProvider } from '@/core/favorites/FavoriteRemoteSyncContext';
import { AppCoreProvider } from '@/core/react/AppCoreProvider';
import { FamousProvider } from '@/core/react/contexts/FamousContext';
import { SearchProvider } from '@/core/react/contexts/SearchContext';
import { LinguiProvider } from '@/i18n/LinguiProvider';
import { AuthProvider } from '@/navigation/auth/AuthContext';
import favoritesFixtures from '@/screens/Favorites/Favorites.integration.fixture';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

jest.mock('@/api/ads', () => {
  const actual = jest.requireActual('@/api/ads');
  return {
    ...actual,
    favoritesApi: {
      ...actual.favoritesApi,
      listFavorites: jest.fn().mockResolvedValue([]),
      bulkCheck: jest.fn().mockResolvedValue({ favorites: [] }),
    },
  };
});

jest.mock('@react-navigation/native', () => {
  const actual = jest.requireActual('@react-navigation/native');
  return {
    ...actual,
    useNavigation: () => ({ navigate: jest.fn(), isFocused: () => true }),
    useFocusEffect: () => {},
  };
});

jest.mock('expo-symbols', () => {
  const React = require('react');
  const { View } = require('react-native');
  return { SymbolView: ({ testID }: { testID?: string }) => React.createElement(View, { testID }) };
});

jest.mock('@/components/Modal', () => {
  const actual = jest.requireActual('@/components/Modal');
  return {
    ...actual,
    SavedSearchActionsSheet: () => null,
  };
});

function renderFixture(ui: React.ReactElement) {
  const eventBus = new EventBus();
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return renderWithRestyle(
    <LinguiProvider>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <AppCoreProvider eventBus={eventBus}>
            <SearchProvider>
              <FamousProvider>
                <FavoriteRemoteSyncProvider>
                  <NavigationContainer>{ui}</NavigationContainer>
                </FavoriteRemoteSyncProvider>
              </FamousProvider>
            </SearchProvider>
          </AppCoreProvider>
        </AuthProvider>
      </QueryClientProvider>
    </LinguiProvider>,
  );
}

type FixtureFn = React.ComponentType;

describe('SCX-W6 Favorites integration Cosmos fixtures', () => {
  it('exports non-empty fixture map', () => {
    expect(Object.keys(favoritesFixtures).length).toBeGreaterThan(0);
  });

  it.each([
    ['Empty', favoritesFixtures.Empty],
    ['PinnedTwo', favoritesFixtures.PinnedTwo],
    ['ManyPaymos_Stress150', favoritesFixtures.ManyPaymos_Stress150],
    ['SavedSearchesTwo', favoritesFixtures.SavedSearchesTwo],
    ['Mixed_PinnedAndSearches', favoritesFixtures.Mixed_PinnedAndSearches],
  ] as const)('renders %s under core providers', (_label, Fixture) => {
    const Comp = Fixture as FixtureFn;
    const { toJSON } = renderFixture(<Comp />);
    expect(toJSON()).toBeTruthy();
  });
});

