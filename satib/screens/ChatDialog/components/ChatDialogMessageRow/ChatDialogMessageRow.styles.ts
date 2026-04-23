import { colors as colorsConstants } from '@/constants/Colors';
import { s, vs } from '@/utils/scale';
import { StyleSheet } from 'react-native';

export function createChatDialogMessageRowStyles() {
  return StyleSheet.create({
    row: { width: '100%' },
    rowOther: { alignItems: 'flex-start' },
    rowMine: { alignItems: 'flex-end' },
    bubble: {
      maxWidth: '88%',
      borderRadius: 14,
      paddingHorizontal: s(8),
      paddingTop: vs(4),
      paddingBottom: vs(4),
    },
    otherBubble: { backgroundColor: '#FFFFFF',minWidth: s(90) },
    mineBubble: { backgroundColor: '#027BD51A',minWidth: s(90) },
    messageText: { color: colorsConstants.footerLink.text },
    metaRow: {
      marginTop: vs(4),
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'flex-end',
      gap: s(4),
    },
    timeText: { color: colorsConstants.footerLink.text, fontSize: s(10), lineHeight: vs(10),fontFamily: 'InterLight' },
    messageHighlight: { color: colorsConstants.mainColor.text, fontWeight: '400', fontSize: s(14), lineHeight: vs(16), letterSpacing: -0.4 },
  });
}
