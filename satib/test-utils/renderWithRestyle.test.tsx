import React from 'react';
import { Text } from 'react-native';
import { useTheme } from '@shopify/restyle';

import type { AppRestyleTheme } from '@/theme';

import { renderWithRestyle } from './renderWithRestyle';

function ThemeProbe() {
  const theme = useTheme<AppRestyleTheme>();
  return <Text testID='theme-probe-body'>{theme.colors.body}</Text>;
}

describe('renderWithRestyle', () => {
  it('provides Restyle theme so useTheme works', () => {
    const { getByTestId } = renderWithRestyle(<ThemeProbe />);
    expect(getByTestId('theme-probe-body')).toBeTruthy();
  });
});
