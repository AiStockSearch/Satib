import { render, screen } from '@testing-library/react-native';
import React from 'react';
import { Text } from 'react-native';

import { AppRestyleProvider } from './AppRestyleProvider';

describe('AppRestyleProvider', () => {
  it('renders children inside Restyle ThemeProvider without throwing', () => {
    render(
      <AppRestyleProvider forcedScheme='light'>
        <Text testID='restyle-child'>ok</Text>
      </AppRestyleProvider>
    );

    expect(screen.getByTestId('restyle-child')).toBeTruthy();
  });
});
