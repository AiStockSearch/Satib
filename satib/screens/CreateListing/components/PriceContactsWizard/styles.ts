import { StyleSheet } from 'react-native';

import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

export function createPriceContactsWizardStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    root: {
      flex: 1,
      paddingHorizontal: s(16),
      paddingTop: vs(12),
      backgroundColor: colors.listingWizardStep0Canvas,
    },
    tabsRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: '100%',
      marginBottom: vs(14),
      gap: s(10),
    },
    tabLabelText: {
      fontSize: ms(13),
      lineHeight: vs(13),
    },
    modeHintText: {
      marginTop: -vs(6),
      marginBottom: vs(12),
      fontSize: ms(13),
      lineHeight: ms(18),
      color: colors.foregroundSubdued,
    },
    currencyTabsBlock: {
      marginVertical: vs(12),
      gap: s(10),
    },
    currencyChecklist: {
      flexDirection: 'column',
      gap: vs(10),
    },
    fieldBlock: {
      borderRadius: ms(12),
      backgroundColor: colors.backgroundSurface,
      paddingHorizontal: s(12),
      paddingVertical: vs(12),
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.borderSubtle,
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
      color: colors.foregroundRegular,
    },
  });
}
