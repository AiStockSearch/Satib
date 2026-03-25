import { StyleSheet } from 'react-native';

import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

export function createStatusModalStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    card: {
      borderRadius: ms(16),
      paddingTop: vs(28),
      paddingBottom: vs(24),
      width: '100%',
      alignItems: 'center',
    },
    mailIconWrap: {
      width: s(100),
      height: s(100),
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: vs(24),
    },
    mailGlyph: {
      color: colors.listingDetailsBorderFaint,
      fontSize: ms(52),
      lineHeight: ms(52),
    },
    successOuter: {
      width: s(100),
      height: s(100),
      borderRadius: s(45),
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: vs(24),
    },
    successInner: {
      width: s(74),
      height: s(74),
      borderRadius: s(37),
      alignItems: 'center',
      justifyContent: 'center',
    },
    successGlyph: {
      color: colors.modalButtonPrimaryLabel,
      fontSize: ms(34),
      lineHeight: ms(34),
    },
    title: {
      textAlign: 'center',
      color: colors.modalPromoHeadline,
      marginBottom: vs(14),
    },
    description: {
      textAlign: 'center',
      color: colors.modalMetaMuted,
      fontSize: ms(14),
      lineHeight: ms(16),
      marginBottom: vs(28),
    },
  });
}
