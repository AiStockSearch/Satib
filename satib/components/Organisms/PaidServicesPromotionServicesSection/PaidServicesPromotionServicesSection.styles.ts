import { StyleSheet } from 'react-native';

import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

export function createPaidServicesPromotionServicesSectionStyles(theme: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    sectionTitle: {
      fontSize: ms(18),
      lineHeight: vs(24),
      marginBottom: vs(10),
      color: theme.foregroundRegular,
    },
    topEnabledBlock: {
      marginTop: vs(10),
      width: '100%',
    },
    promoBanner: {
      marginTop: vs(8),
      width: '100%',
      alignItems: 'center',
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
    rowDivider: {
      height: 1,
      marginVertical: vs(12),
      backgroundColor: theme.borderSubtle,
    },
    topDaysRow: {
      borderWidth: 1,
      borderRadius: ms(10),
      paddingHorizontal: s(10),
      paddingVertical: vs(9),
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: s(8),
      backgroundColor: theme.modalRowMutedBg,
      borderColor: theme.borderSubtle,
    },
    topDaysValueCluster: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: s(6),
    },
    mutedText: {
      color: theme.foregroundSubdued,
    },
  });
}
