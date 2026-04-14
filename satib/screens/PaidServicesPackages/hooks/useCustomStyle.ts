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
        termsLink: {
          marginTop: vs(4),
          marginBottom: vs(16),
          alignSelf: 'center',
          flexDirection: 'row',
          alignItems: 'center',
          gap: s(3),
        },
        termsLinkText: {
          color: theme.colors.foregroundSubdued,
          fontSize: ms(13),
          lineHeight: vs(16),
        },
        scrollPad: {
          paddingHorizontal: s(16),
          paddingBottom: vs(24),
        },
      }),
    [screenBg, theme.colors]
  );
}
