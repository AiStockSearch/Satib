import { StyleSheet } from 'react-native';

import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

export function createSortingModalStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    card: {
      width: '100%',
      alignSelf: 'center',
      borderTopLeftRadius: ms(20),
      borderTopRightRadius: ms(20),
    },
    optionsList: {
      gap: vs(10),
    },
    optionRow: {
      minHeight: vs(38),
      backgroundColor: colors.modalRowMutedBg,
      borderRadius: ms(10),
      paddingHorizontal: s(14),
    },
  });
}
