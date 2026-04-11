import { StyleSheet } from 'react-native';

import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

export function createDescriptionWizardStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    root: {
      flex: 1,
      paddingHorizontal: s(16),
      paddingTop: vs(12),
      backgroundColor: colors.listingWizardStep0Canvas,
    },
    fieldWrap: {
      borderRadius: ms(12),
      backgroundColor: colors.backgroundSurface,
      paddingHorizontal: s(12),
      paddingVertical: vs(12),
      minHeight: vs(160),
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.borderSubtle,
    },
    input: {
      flex: 1,
      minHeight: vs(120),
      fontSize: ms(14),
      lineHeight: ms(18),
      color: colors.foregroundRegular,
      padding: 0,
      margin: 0,
      textAlignVertical: 'top',
    },
    helperRow: {
      marginTop: vs(8),
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    helperText: {
      fontSize: ms(12),
      lineHeight: ms(14),
      color: colors.foregroundSubdued,
    },
    counterText: {
      fontSize: ms(12),
      lineHeight: ms(14),
      color: colors.foregroundSubdued,
    },
  });
}
