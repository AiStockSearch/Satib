import { useTheme } from '@shopify/restyle';
import { useMemo } from 'react';
import { StyleSheet } from 'react-native';

import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

export function useCustomStyle(screenBg: string) {
  const theme = useTheme<AppRestyleTheme>();

  return useMemo(
    () =>
      StyleSheet.create({
        screen: { backgroundColor: screenBg },
        previewCard: {
          minHeight: vs(148),
          borderWidth: 1,
          borderRadius: ms(14),
          marginBottom: vs(12),
          overflow: 'hidden',
          alignItems: 'center',
          justifyContent: 'center',
          paddingHorizontal: s(10),
          paddingVertical: vs(12),
          backgroundColor: theme.colors.backgroundSurface,
          borderColor: theme.colors.borderSubtle,
        },
        previewSectionTitle: {
          fontSize: ms(18),
          lineHeight: vs(24),
          marginBottom: vs(10),
          color: theme.colors.foregroundRegular,
        },
        scrollContent: {
          paddingHorizontal: s(16),
          paddingTop: vs(12),
          paddingBottom: vs(24),
        },
        footer: {
          paddingHorizontal: s(16),
          paddingBottom: vs(14),
          backgroundColor:'#ffffff',
          padding:14
        },
      }),
    [screenBg, theme.colors],
  );
}
