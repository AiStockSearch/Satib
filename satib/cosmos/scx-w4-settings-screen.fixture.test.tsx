/* eslint-disable lingui/no-unlocalized-strings */
/**
 * Smoke: Settings integration fixture монтируется под Restyle без падений (wave SCX-W4).
 */
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import settingsFixtures from '@/screens/Settings/Settings.integration.fixture';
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

describe('SCX-W4 Settings integration Cosmos fixtures', () => {
  it('exports non-empty fixture map', () => {
    expect(Object.keys(settingsFixtures).length).toBeGreaterThan(0);
  });

  it.each([
    ['DeleteFlowAuthorized', settingsFixtures.DeleteFlowAuthorized],
    ['DeleteFlowConfirmOpened', settingsFixtures.DeleteFlowConfirmOpened],
    ['DeleteFlowErrorStatus', settingsFixtures.DeleteFlowErrorStatus],
    ['DeleteFlowMissingUser', settingsFixtures.DeleteFlowMissingUser],
    ['AuthRequiredStatusOpened', settingsFixtures.AuthRequiredStatusOpened],
    ['LongLabels', settingsFixtures.LongLabels],
    ['ManyRows', settingsFixtures.ManyRows],
    ['ManyRows_LongLabels', settingsFixtures.ManyRows_LongLabels],
  ] as const)('renders %s under Restyle', (_label, Fixture) => {
    const Comp = Fixture as FixtureFn;
    const { toJSON } = renderFixture(<Comp />);
    expect(toJSON()).toBeTruthy();
  });
});

