import { StyleSheet } from 'react-native';

import type { AppRestyleTheme } from '@/theme';

export function createCreateListingStyles(colors: AppRestyleTheme['colors'], insetsBottom: number) {
  return StyleSheet.create({
    root: {
      flex: 1,
      backgroundColor: colors.backgroundRegular,
    },
    list: {
      flex: 1,
    },
    ctaDockOuter: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      paddingBottom: insetsBottom,
    },
  });
}
