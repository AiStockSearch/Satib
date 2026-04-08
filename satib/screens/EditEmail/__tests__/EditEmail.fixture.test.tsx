import React from 'react';
import { render } from '@testing-library/react-native';

import fixtures from '../__fixtures__/EditEmail.fixture';

describe('EditEmail fixture smoke', () => {
  it('renders all fixture scenarios', () => {
    Object.values(fixtures).forEach((Scenario) => {
      expect(() => render(<Scenario />)).not.toThrow();
    });
  });
});

