/* eslint-disable lingui/no-unlocalized-strings */
/**
 * Smoke: ChatDialog integration fixture монтируется под Restyle без падений (wave SCX-W5).
 */
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import chatDialogFixtures from '@/screens/ChatDialog/__fixtures__/ChatDialog.integration.fixture';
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

describe('SCX-W5 ChatDialog integration Cosmos fixtures', () => {
  it('exports non-empty fixture map', () => {
    expect(Object.keys(chatDialogFixtures).length).toBeGreaterThan(0);
  });

  it.each([
    ['Default', chatDialogFixtures.Default],
    ['LongTitle', chatDialogFixtures.LongTitle],
    ['MineOnly', chatDialogFixtures.MineOnly],
    ['EmptyMessages', chatDialogFixtures.EmptyMessages],
    ['DraftFilled', chatDialogFixtures.DraftFilled],
    ['LongMessages_ManyItems', chatDialogFixtures.LongMessages_ManyItems],
    ['LoadingMore', chatDialogFixtures.LoadingMore],
  ] as const)('renders %s under Restyle', (_label, Fixture) => {
    const Comp = Fixture as FixtureFn;
    const { toJSON } = renderFixture(<Comp />);
    expect(toJSON()).toBeTruthy();
  });
});

