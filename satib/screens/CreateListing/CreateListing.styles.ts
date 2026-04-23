import { colors as colorsConstants } from '@/constants/Colors';
import { StyleSheet } from 'react-native';


export function createCreateListingStyles( insetsBottom: number) {
  return StyleSheet.create({
    root: {
      flex: 1,
      backgroundColor: colorsConstants.mainColor.background,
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
