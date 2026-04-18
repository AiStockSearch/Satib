import { StyleSheet } from 'react-native';
import { s, vs, ms } from '@/utils/scale';
import { colors } from './LegalFooter';


export function createLegalFooterStyles() {
  return StyleSheet.create({
    footer: {
      backgroundColor: colors.footerLink.background,
      paddingHorizontal: s(16),
      // paddingTop: vs(50),
      // paddingBottom: vs(50),
      position: 'relative',
    },
    footerText: {
      color: colors.footerLink.text,
      lineHeight: vs(16),
      fontSize: ms(14),
    },
    footerTextParagraph: {
      marginTop: vs(10),
    },
    footerLink: {
      textDecorationLine: 'underline',
      color: colors.footerLink.link,
      lineHeight: vs(16),
      fontSize: ms(14),
    },
    socialRow: {
      // position: 'absolute',
      paddingTop: vs(34),
      flexDirection: 'row',
      gap: s(29),
    },
    socialRowItem: { gap: vs(14), paddingTop: vs(50) },
  });
}
