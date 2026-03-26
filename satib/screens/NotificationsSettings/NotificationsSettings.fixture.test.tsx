import React from 'react';
import { render } from '@testing-library/react-native';

import fixtures from './NotificationsSettings.fixture';

describe('NotificationsSettings fixture smoke', () => {
  it('renders all fixture scenarios', () => {
    Object.values(fixtures).forEach((Scenario) => {
      expect(() => render(<Scenario />)).not.toThrow();
    });
  });
});

