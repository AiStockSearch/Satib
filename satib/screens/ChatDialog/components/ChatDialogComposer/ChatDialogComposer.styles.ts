import { StyleSheet } from 'react-native';

import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';

export function createChatDialogComposerStyles(
  colors: AppRestyleTheme['colors'],
  composerBottomPad: number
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
      paddingBottom: composerBottomPad,
    },
    inputBar: {
      borderRadius: 14,
      backgroundColor: colors.chatDialogInputBarBg,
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
      color: colors.chatDialogMessageText,
      fontSize: s(14),
      lineHeight: vs(16),
      paddingVertical: 0,
      paddingHorizontal: 0,
      maxHeight: vs(100),
    },
    sendBtn: {
      width: s(30),
      borderWidth: 1,
      height: s(30),
      borderColor:'#4CB1F3',
      backgroundColor:'#F2F6F9',
      borderRadius: 15,
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
}
