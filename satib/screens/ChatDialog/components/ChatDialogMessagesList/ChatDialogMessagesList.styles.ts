import { StyleSheet } from 'react-native';

import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';
import { colors as colorsConstants } from '@/constants/Colors';

export function createChatDialogMessagesListStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    list: { flex: 1 },
    content: {
      backgroundColor: colorsConstants.footerLink.background,
      paddingHorizontal: s(16),
      paddingTop: vs(10),
      paddingBottom: vs(12),
    },
    dayChip: {
      alignSelf: 'center',
      marginTop: vs(16),
      marginBottom: vs(12),
      paddingHorizontal: s(14),
      minHeight: vs(24),
      borderRadius: 12,
      backgroundColor:  colorsConstants.external.text,
      justifyContent: 'center',
    },
    dayText: { color: colorsConstants.footerLink.background },
    messageGap: { height: vs(8) },
    loadMoreWrap: {
      alignSelf: 'center',
      marginTop: vs(10),
      marginBottom: vs(10),
      paddingHorizontal: s(14),
      minHeight: vs(32),
      borderRadius: 12,
      backgroundColor: colors.chatDialogDayChipBg,
      justifyContent: 'center',
    },
    loadMoreText: { color: colors.chatDialogDayChipText },
  });
}
