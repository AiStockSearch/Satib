import { StyleSheet } from 'react-native';

import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';
import { HOME_HEADER_CHROME_BG } from '@/constants/homeHeaderChrome';

export function createCharacteriscticWizardStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    root: {
      flex: 1,
      paddingHorizontal: s(16),
      paddingTop: vs(10),
      paddingBottom: vs(12),
      backgroundColor: HOME_HEADER_CHROME_BG,
    },
    list: {
      flex: 1,
    },
    listContent: {
      paddingBottom: vs(12),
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
      color: colors.figmaTextPrimary,
      textAlign: 'center',
    },
    stateDescription: {
      color: colors.figmaTextSecondary,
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

