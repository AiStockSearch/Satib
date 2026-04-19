import { StyleSheet } from 'react-native';

import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';
import { colors as colorsConstants } from '@/constants/Colors';

export function createActivePromotionsModalStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    card: {
      borderRadius: ms(16),
      width: '100%',
    },
    list: {
      backgroundColor:colorsConstants.mainColor.background,
      marginTop: vs(8),
    },
    itemCard: {
      backgroundColor: colorsConstants.footerLink.background,
      borderRadius: ms(8),
      minHeight: vs(58),
      paddingHorizontal: s(12),
      paddingVertical: vs(6),
      flexDirection: 'row',
      alignItems: 'center',
      gap: s(12),
      marginVertical: vs(2),
    },
    itemCardDanger: {
      borderWidth: 1,
      borderColor: colors.promotionStatusInsufficient,
    },
    itemCardDisabled: {
      opacity: 0.45,
    },
    itemIconWrap: {
      width: s(35),
      height: s(35),
      borderRadius: ms(10),
      alignItems: 'center',
      justifyContent: 'center',
    },
    itemContent: {
      flex: 1,
      justifyContent: 'center',
      gap: vs(4),
    },
    itemTitle: {
      color: colorsConstants.mainColor.text,
      fontSize: ms(16),
      lineHeight: ms(16),
    },
    itemAmount: {
      color: colorsConstants.mainColor.text,
      fontSize: ms(12),
      lineHeight: ms(14),
    },
    itemStatus: {
      color: colorsConstants.mainColor.text,
      fontSize: ms(14),
      lineHeight: ms(14),
    },
  });
}
