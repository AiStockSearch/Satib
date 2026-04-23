import { StyleSheet } from 'react-native';
import { colors as colorsConstants } from '@/constants/Colors';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';

export function createChatDialogComposerStyles(
) {
  return StyleSheet.create({
    composerKeyboardWrap: {
      width: '100%',
    },
    statusHint: {
      paddingHorizontal: s(12),
      paddingBottom: vs(4),
    },
    statusHintText: {
      fontSize: s(12),
      lineHeight: vs(14),
    },
    inputBarWrap: {
      paddingHorizontal: s(12),
      paddingTop: vs(8),
      paddingBottom: vs(10),
    },
    inputBar: {
      borderRadius: 14,
      borderWidth: 1,
      borderColor: colorsConstants.footerLink.text,
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: s(8),
      paddingHorizontal: s(10),
      paddingVertical: vs(8),
    },
    attachBtn: {
      width: s(30),
      height: s(30),
      borderRadius: 15,
      alignItems: 'center',
      justifyContent: 'center',
    },
    input: {
      flex: 1,
      color: colorsConstants.mainColor.text,
      fontSize: s(14),
      fontWeight: '700',
      lineHeight: vs(16),
      paddingVertical: vs(4),
      paddingHorizontal: s(4),
      maxHeight: vs(100),
    },
    sendBtn: {
      width: s(30),
      borderWidth: 1,
      height: s(30),
      borderColor: colorsConstants.external.text,
      backgroundColor: colorsConstants.footerLink.background,
      borderRadius: 15,
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
}
