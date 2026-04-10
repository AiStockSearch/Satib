/* eslint-disable lingui/no-unlocalized-strings */
/**
 * Smoke: Notifications integration fixture монтируется под Restyle без падений (wave SCX-W7).
 */
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import notificationsFixtures from '@/screens/Notifications/Notifications.integration.fixture';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

jest.mock('expo-symbols', () => {
  const React = require('react');
  const { View } = require('react-native');
  return { SymbolView: () => React.createElement(View) };
});

function renderFixture(ui: React.ReactElement) {
  return renderWithRestyle(
    <LinguiProvider>
      <NavigationContainer>{ui}</NavigationContainer>
    </LinguiProvider>,
  );
}

type FixtureFn = React.ComponentType;

describe('SCX-W7 Notifications integration Cosmos fixtures', () => {
  it('exports non-empty fixture map', () => {
    expect(Object.keys(notificationsFixtures).length).toBeGreaterThan(0);
  });

  it.each([
    ['Default', notificationsFixtures.Default],
    ['InitialLoading', notificationsFixtures.InitialLoading],
    ['FeedError', notificationsFixtures.FeedError],
    ['Empty', notificationsFixtures.Empty],
    ['RefreshingOverlay', notificationsFixtures.RefreshingOverlay],
    ['LongText', notificationsFixtures.LongText],
    ['ManyItems_60', notificationsFixtures.ManyItems_60],
    ['WithAvatar', notificationsFixtures.WithAvatar],
    ['ModalOpened', notificationsFixtures.ModalOpened],
    ['NoInsets', notificationsFixtures.NoInsets],
  ] as const)('renders %s under Restyle', (_label, Fixture) => {
    const Comp = Fixture as FixtureFn;
    const { toJSON } = renderFixture(<Comp />);
    expect(toJSON()).toBeTruthy();
  });
});

