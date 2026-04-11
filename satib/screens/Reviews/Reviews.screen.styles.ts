import { StyleSheet } from 'react-native';

import { TAB_BAR_HEIGHT } from '@/components/AppBottomTabs/AppBottomTabs.styles';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';

export function createReviewsScreenStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.settingsScreenCanvas,
    },
    chrome: {
      flex: 1,
      position: 'relative',
      overflow: 'hidden',
    },
    list: {
      flex: 1,
      backgroundColor: colors.settingsScreenCanvas,
    },
    content: {
      paddingHorizontal: s(12),
      paddingTop: vs(12),
      flexGrow: 1,
    },
    headerSummary: {
      marginBottom: vs(2),
    },
    ctaGap: {
      height: vs(10),
    },
    sectionGap: {
      height: vs(8),
    },
    itemGap: {
      height: vs(8),
    },
    footerInset: {
      height: TAB_BAR_HEIGHT + vs(20),
    },
    footerLoader: {
      paddingVertical: vs(16),
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
}

export type ReviewsScreenStyles = ReturnType<typeof createReviewsScreenStyles>;
