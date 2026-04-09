import { StyleSheet } from 'react-native';

import { HOME_HEADER_CHROME_BG } from '@/constants/homeHeaderChrome';
import { ms, s, vs } from '@/utils/scale';

export function createPriceContactsWizardStyles(colors: {
  backgroundCanvas: string;
  figmaTextSecondary: string;
  figmaTextTertiary: string;
}) {
  return StyleSheet.create({
    root: {
      flex: 1,
      paddingHorizontal: s(16),
      paddingTop: vs(12),
      backgroundColor: HOME_HEADER_CHROME_BG,
    },
    tabsRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: '100%',
      marginBottom: vs(14),
      gap: s(10),
    },
    modeHintText: {
      marginTop: -vs(6),
      marginBottom: vs(12),
      fontSize: ms(13),
      lineHeight: ms(18),
      color: colors.figmaTextTertiary,
    },
    fieldBlock: {
      borderRadius: ms(12),
      backgroundColor: colors.backgroundCanvas,
      paddingHorizontal: s(12),
      paddingVertical: vs(12),
      borderWidth: 0.2,
      borderColor: colors.figmaTextTertiary,
      gap: vs(12),
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: s(12),
    },
    negotiableRow: {
      marginTop: vs(12),
    },
    rowLabel: {
      fontSize: ms(14),
      lineHeight: ms(18),
      color: colors.figmaTextSecondary,
    },
    currencyText: {
      fontSize: ms(14),
      lineHeight: ms(18),
      color: colors.figmaTextTertiary,
    },
  });
}

