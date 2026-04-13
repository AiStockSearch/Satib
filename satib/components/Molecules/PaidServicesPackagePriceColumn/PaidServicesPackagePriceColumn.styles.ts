import { StyleSheet } from 'react-native';

import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

export function createPaidServicesPackagePriceColumnStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    root: {
      alignItems: 'flex-end',
      flex: 1,
    },
    priceRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: s(4),
    },
    discountPill: {
      backgroundColor: colors.promotionWashPrice,
      borderRadius: ms(6),
      paddingHorizontal: s(6),
    },
    discountText: {
      color: colors.promotionIconPrice,
      fontSize: ms(14),
      lineHeight: vs(18),
      fontWeight: '600',
    },
    total: {
      color: colors.foregroundRegular,
      fontWeight: '700',
      fontSize: ms(16),
      lineHeight: vs(18),
    },
    perUnit: {
      color: colors.foregroundSubdued,
      marginTop: vs(4),
      fontSize: ms(12),
      lineHeight: vs(14),
    },
  });
}
