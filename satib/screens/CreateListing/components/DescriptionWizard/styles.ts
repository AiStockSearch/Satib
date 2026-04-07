import { StyleSheet } from 'react-native';

import { ms, s, vs } from '@/utils/scale';
import { HOME_HEADER_CHROME_BG } from '@/constants/homeHeaderChrome';

export function createDescriptionWizardStyles(colors: {
  backgroundCanvas: string;
  figmaTextTertiary: string;
  figmaTextSecondary: string;
}) {
  return StyleSheet.create({
    root: {
      flex: 1,
      paddingHorizontal: s(16),
      paddingTop: vs(12),
      backgroundColor: HOME_HEADER_CHROME_BG,
    },
    fieldWrap: {
      borderRadius: ms(12),
      backgroundColor: colors.backgroundCanvas,
      paddingHorizontal: s(12),
      paddingVertical: vs(12),
      minHeight: vs(160),
      borderWidth: 0.2,
      borderColor: colors.figmaTextTertiary,
    },
    input: {
      flex: 1,
      minHeight: vs(120),
      fontSize: ms(14),
      lineHeight: ms(18),
      color: colors.figmaTextSecondary,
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
      color: colors.figmaTextTertiary,
    },
    counterText: {
      fontSize: ms(12),
      lineHeight: ms(14),
      color: colors.figmaTextTertiary,
    },
  });
}

