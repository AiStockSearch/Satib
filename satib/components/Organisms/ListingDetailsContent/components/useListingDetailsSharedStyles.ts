import { useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { useTheme } from '@shopify/restyle';

import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';

export function useListingDetailsSharedStyles() {
  const theme = useTheme<AppRestyleTheme>();
  return useMemo(
    () =>
      StyleSheet.create({
        section: {
          backgroundColor: theme.colors.listingDetailsSurface,
          paddingHorizontal: s(16),
          paddingVertical: vs(14),
        },
        linkText: { color: theme.colors.listingDetailsLink, fontSize: 14, lineHeight: vs(14) },
      }),
    [theme]
  );
}
