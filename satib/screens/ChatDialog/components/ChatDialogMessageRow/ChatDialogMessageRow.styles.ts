import { StyleSheet } from 'react-native';

import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';

export function createChatDialogMessageRowStyles(colors: AppRestyleTheme['colors']) {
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
    otherBubble: { backgroundColor: colors.chatDialogBubbleIncoming },
    mineBubble: { backgroundColor: colors.chatDialogBubbleIncoming },
    messageText: { color: colors.chatDialogMessageText },
    metaRow: {
      marginTop: vs(4),
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'flex-end',
      gap: s(4),
    },
    timeText: { color: colors.chatDialogMetaTime, fontSize: s(10), lineHeight: vs(10) },
    messageHighlight: { fontWeight: '400', fontSize: s(14), lineHeight: vs(16), letterSpacing: -0.4 },
  });
}
