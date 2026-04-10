/* eslint-disable lingui/no-unlocalized-strings */
/**
 * Smoke: Payments integration fixture монтируется под Restyle без падений (wave SCX-W3).
 */
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import paymentsFixtures from '@/screens/Payments/Payments.integration.fixture';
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

describe('SCX-W3 Payments integration Cosmos fixtures', () => {
  it('exports non-empty fixture map', () => {
    expect(Object.keys(paymentsFixtures).length).toBeGreaterThan(0);
  });

  it.each([
    ['Default', paymentsFixtures.Default],
    ['EmptyList', paymentsFixtures.EmptyList],
    ['LongListForScroll', paymentsFixtures.LongListForScroll],
    ['Refreshing', paymentsFixtures.Refreshing],
    ['LoadingMoreFooter', paymentsFixtures.LoadingMoreFooter],
    ['SearchModalOpen_LongQuery', paymentsFixtures.SearchModalOpen_LongQuery],
    ['LongHeaderAndFilterText', paymentsFixtures.LongHeaderAndFilterText],
  ] as const)('renders %s under Restyle', (_label, Fixture) => {
    const Comp = Fixture as FixtureFn;
    const { toJSON } = renderFixture(<Comp />);
    expect(toJSON()).toBeTruthy();
  });
});

