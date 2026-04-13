import { StyleSheet } from 'react-native';

import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

export function createActionModalTextInputSheetStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    card: {
      width: '100%',
      borderTopLeftRadius: ms(20),
      borderTopRightRadius: ms(20),
      gap: vs(12),
    },
    inputRow: {
      paddingHorizontal: s(18),
      paddingTop: vs(18),
      paddingBottom: vs(22),
      backgroundColor: colors.modalSheetCanvasBg,
    },
    inputStyle: {
    },
    actions: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: s(12),
      marginTop: vs(16),
      marginBottom: vs(20),
    },
    actionButton: {
      flex: 1,
    },
  });
}

