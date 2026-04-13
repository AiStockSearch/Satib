import React, { useMemo } from 'react';
import { StyleSheet, View, StyleProp, ViewStyle } from 'react-native';
import { useTheme } from '@shopify/restyle';

import type { AppRestyleTheme } from '@/theme';
import { ms } from '@/utils/scale';

const DOT = ms(10);

const BASE = StyleSheet.create({
  wrap: {
    width: DOT,
    height: DOT,
    borderRadius: DOT / 2,
  },
});

export const SORT_TOOLBAR_ACTIVE_INDICATOR_TEST_ID = 'home-subcategories-sort-active-indicator';

/** Decorative dot: sort is non-default (maps to backend sort). Parent CTA owns a11y. */
export function SortToolbarActiveDot() {
  const theme = useTheme<AppRestyleTheme>();
  const dotStyle = useMemo(
    () => [BASE.wrap, { backgroundColor: theme.colors.figmaSystemError, position: 'absolute', right: 0, top: 0 }],
    [theme.colors.figmaSystemError]
  ) as StyleProp<ViewStyle>;

  return (
    <View accessible={false} testID={SORT_TOOLBAR_ACTIVE_INDICATOR_TEST_ID} style={dotStyle} />
  );
}
