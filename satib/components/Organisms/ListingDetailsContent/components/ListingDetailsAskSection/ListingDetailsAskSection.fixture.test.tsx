jest.mock('expo-symbols', () => ({
  SymbolView: () => null,
}));

import React from 'react';

import fixtures from './ListingDetailsAskSection.fixture';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

describe('ListingDetailsAskSection Cosmos fixtures', () => {
  it('renders every fixture scenario under Restyle', () => {
    Object.values(fixtures).forEach((Scenario) => {
      expect(() => renderWithRestyle(<Scenario />)).not.toThrow();
    });
  });
});
