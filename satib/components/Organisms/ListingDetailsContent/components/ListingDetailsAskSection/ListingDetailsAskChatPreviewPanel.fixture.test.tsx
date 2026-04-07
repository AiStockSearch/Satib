jest.mock('expo-symbols', () => ({
  SymbolView: () => null,
}));

import React from 'react';

import fixtures from './ListingDetailsAskChatPreviewPanel.fixture';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

describe('ListingDetailsAskChatPreviewPanel fixtures', () => {
  it('every variant renders under Restyle', () => {
    Object.values(fixtures).forEach((Scenario) => {
      expect(() => renderWithRestyle(<Scenario />)).not.toThrow();
    });
  });
});

