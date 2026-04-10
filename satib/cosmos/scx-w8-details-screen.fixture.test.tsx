/* eslint-disable lingui/no-unlocalized-strings */
/**
 * Smoke: Details integration fixture монтируется под Restyle без падений (wave SCX-W8).
 */
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import detailsFixtures from '@/screens/Details/Details.integration.fixture';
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

describe('SCX-W8 Details integration Cosmos fixtures', () => {
  it('exports non-empty fixture map', () => {
    expect(Object.keys(detailsFixtures).length).toBeGreaterThan(0);
  });

  it.each([
    ['Default', detailsFixtures.Default],
    ['InitialLoading', detailsFixtures.InitialLoading],
    ['Error', detailsFixtures.Error],
    ['Empty', detailsFixtures.Empty],
    ['LongText', detailsFixtures.LongText],
    ['ManyCharacteristics_40', detailsFixtures.ManyCharacteristics_40],
    ['ManyImages_12', detailsFixtures.ManyImages_12],
    ['SimilarMany_20', detailsFixtures.SimilarMany_20],
    ['ExistingChatPreview', detailsFixtures.ExistingChatPreview],
    ['DescriptionImagePreviewOpened', detailsFixtures.DescriptionImagePreviewOpened],
    ['NoCoordinates', detailsFixtures.NoCoordinates],
  ] as const)('renders %s under Restyle', (_label, Fixture) => {
    const Comp = Fixture as FixtureFn;
    const { toJSON } = renderFixture(<Comp />);
    expect(toJSON()).toBeTruthy();
  });
});

