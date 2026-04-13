import { StyleSheet } from 'react-native';

import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

export function createPaidServicesAppliedCalculatorSectionStyles(theme: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    sectionTitle: {
      fontSize: ms(18),
      lineHeight: vs(24),
      marginBottom: vs(10),
    },
    card: {
      borderWidth: 1,
      borderRadius: ms(14),
      paddingHorizontal: s(12),
      paddingVertical: vs(12),
      marginBottom: vs(14),
      backgroundColor: theme.backgroundSurface,
      borderColor: theme.borderSubtle,
    },
    appliedRowSpacing: {
      marginTop: vs(3),
    },
  });
}
