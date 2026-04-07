jest.mock('expo-symbols', () => ({
  SymbolView: () => null,
}));

import React from 'react';

import fixtures from './ListingDetailsAskChatPreviewRow.fixture';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

describe('ListingDetailsAskChatPreviewRow fixtures', () => {
  it('every variant renders under Restyle', () => {
    Object.values(fixtures).forEach((Scenario) => {
      expect(() => renderWithRestyle(<Scenario />)).not.toThrow();
    });
  });
});

