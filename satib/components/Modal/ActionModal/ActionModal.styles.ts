import { StyleSheet } from 'react-native';

import type { AppRestyleTheme } from '@/theme';
import { ms, vs } from '@/utils/scale';

export function createActionModalStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    card: {
      gap: ms(10),
      borderRadius: ms(16),
      width: '100%',
    },
    title: {
      textAlign: 'left',
      fontSize: ms(18),
      fontWeight: 'bold',
      color: colors.modalTitleText,
    },
    description: {
      textAlign: 'left',
      color: colors.modalMetaMuted,
      fontSize: ms(14),
      lineHeight: ms(16),
      marginBottom: vs(14),
    },
  });
}
