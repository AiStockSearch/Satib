import { StyleSheet } from 'react-native';
import { s, vs, ms } from '@/utils/scale';
  import { colors as colorsConstants } from '@/constants/Colors';


export function createLegalFooterStyles() {
  return StyleSheet.create({
    footer: {
      backgroundColor: colorsConstants.footerLink.background,
      paddingHorizontal: s(16),
      position: 'relative',
    },
    footerText: {
      color: colorsConstants.footerLink.text,
      lineHeight: vs(16),
      fontSize: ms(14),
    },
    footerTextParagraph: {
      marginTop: vs(10),
    },
    footerLink: {
      textDecorationLine: 'underline',
      color: colorsConstants.footerLink.link,
      lineHeight: vs(16),
      fontSize: ms(14),
    },
    socialRow: {
      paddingTop: vs(34),
      flexDirection: 'row',
      gap: s(29),
    },
    socialRowItem: { gap: vs(14), paddingTop: vs(50) },
  });
}
