import { useTheme } from '@shopify/restyle';
import { useMemo } from 'react';
import { StyleSheet } from 'react-native';

import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';

export function useCustomStyle(screenBg: string) {
  const theme = useTheme<AppRestyleTheme>();

  return useMemo(
    () =>
      StyleSheet.create({
        screen: { backgroundColor: screenBg },
        content: {
          flex: 1,
          paddingHorizontal: s(16),
          paddingTop: vs(12),
          gap: vs(12),
        },
        separator: {
          height: StyleSheet.hairlineWidth,
          marginLeft: s(16),
          backgroundColor: theme.colors.settingsRowSeparator,
        },
      }),
    [screenBg, theme.colors],
  );
}
