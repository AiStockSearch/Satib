import { StyleSheet } from 'react-native';

import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';
import { colors as colorsConstants } from '@/constants/Colors';

export function createCharacteristicWizardStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    root: {
      flex: 1,
      paddingTop: vs(10),
      paddingBottom: vs(12),
      backgroundColor: colorsConstants.mainColor.background,
    },
    list: {
      flex: 1,
    },
    listContent: {
      paddingBottom: vs(12),
      paddingHorizontal: s(16),
    },
    listFooterSpacer: {
      height: vs(120),
    },
    rowWrap: {
      marginBottom: vs(10),
      flex:1
    },
    stateWrap: {
      paddingTop: vs(24),
    },
    stateTitle: {
      marginBottom: vs(6),
      color: colorsConstants.mainColor.text,
      textAlign: 'center',
    },
    stateDescription: {
      color: colorsConstants.footerLink.text,
      textAlign: 'center',
      paddingHorizontal: s(30),
    },
    retryButtonWrap: {
      marginTop: vs(14),
      alignSelf: 'center',
    },

    inputModalCard: {
      paddingHorizontal: s(20),
      paddingBottom: vs(24),
      paddingTop: vs(8),
      flex: 1,
    },
    inputModalActions: {
      gap: vs(10),
      flexDirection: 'row',
      marginTop: vs(18),
    },
  });
}

// Backward-compatible export while typoed symbol is still referenced.
export const createCharacteriscticWizardStyles = createCharacteristicWizardStyles;

