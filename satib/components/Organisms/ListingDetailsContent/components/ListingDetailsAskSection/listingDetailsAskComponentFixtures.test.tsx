jest.mock('expo-symbols', () => ({
  SymbolView: () => null,
}));

import React from 'react';

import composeFixtures from './ListingDetailsAskCompose.fixture';
import panelFixtures from './ListingDetailsAskChatPreviewPanel.fixture';
import rowFixtures from './ListingDetailsAskChatPreviewRow.fixture';
import footerFixtures from './ListingDetailsAskSectionFooter.fixture';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

const bundles = [
  { name: 'ListingDetailsAskChatPreviewRow', fixtures: rowFixtures },
  { name: 'ListingDetailsAskChatPreviewPanel', fixtures: panelFixtures },
  { name: 'ListingDetailsAskCompose', fixtures: composeFixtures },
  { name: 'ListingDetailsAskSectionFooter', fixtures: footerFixtures },
] as const;

describe('ListingDetailsAsk subcomponent Cosmos fixtures', () => {
  it.each(bundles)('$name: every variant renders under Restyle', ({ fixtures }) => {
    Object.values(fixtures).forEach((Scenario) => {
      expect(() => renderWithRestyle(<Scenario />)).not.toThrow();
    });
  });
});
