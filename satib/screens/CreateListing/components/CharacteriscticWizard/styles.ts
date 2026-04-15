import { StyleSheet } from 'react-native';

import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';

export function createCharacteristicWizardStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    root: {
      flex: 1,
      paddingTop: vs(10),
      paddingBottom: vs(12),
      backgroundColor: colors.listingWizardStep0Canvas,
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
      color: colors.foregroundRegular,
      textAlign: 'center',
    },
    stateDescription: {
      color: colors.foregroundSubdued,
      textAlign: 'center',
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

