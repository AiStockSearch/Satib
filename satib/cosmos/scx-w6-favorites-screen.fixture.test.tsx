/* eslint-disable lingui/no-unlocalized-strings */
/**
 * Smoke: Favorites integration fixture монтируется под провайдерами core без падений (wave SCX-W6).
 *
 * Важно: Favorites screen зависит от AppCoreProvider + SearchProvider + FamousProvider.
 * Здесь используем минимальный стек провайдеров (без полного AppWrapper), чтобы Jest оставался стабильным.
 */
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';

import { EventBus } from '@/core/events';
import { AppCoreProvider } from '@/core/react/AppCoreProvider';
import { FamousProvider } from '@/core/react/contexts/FamousContext';
import { SearchProvider } from '@/core/react/contexts/SearchContext';
import { LinguiProvider } from '@/i18n/LinguiProvider';
import favoritesFixtures from '@/screens/Favorites/Favorites.integration.fixture';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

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
  return renderWithRestyle(
    <LinguiProvider>
      <AppCoreProvider eventBus={eventBus}>
        <SearchProvider>
          <FamousProvider>
            <NavigationContainer>{ui}</NavigationContainer>
          </FamousProvider>
        </SearchProvider>
      </AppCoreProvider>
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

