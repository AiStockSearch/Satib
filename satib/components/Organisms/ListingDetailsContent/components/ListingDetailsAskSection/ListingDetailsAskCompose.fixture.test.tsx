import React from 'react';

import fixtures from './ListingDetailsAskCompose.fixture';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

describe('ListingDetailsAskCompose fixtures', () => {
  it('every variant renders under Restyle', () => {
    Object.values(fixtures).forEach((Scenario) => {
      expect(() => renderWithRestyle(<Scenario />)).not.toThrow();
    });
  });
});

