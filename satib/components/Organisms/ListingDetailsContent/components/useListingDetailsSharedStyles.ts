import { useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { useTheme } from '@shopify/restyle';

import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';
import { colors as colorsConstants } from '@/constants/Colors';

export function useListingDetailsSharedStyles() {
  const theme = useTheme<AppRestyleTheme>();
  return useMemo(
    () =>
      StyleSheet.create({
        section: {
          backgroundColor: colorsConstants.mainColor.background,
          paddingHorizontal: s(16),
          paddingTop: vs(10),
        },
        linkText: { color: colorsConstants.external.text, fontSize: 14, lineHeight: vs(14) },
      }),
    [theme]
  );
}
