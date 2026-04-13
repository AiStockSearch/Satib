import { StyleSheet } from 'react-native';

import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

export function createMapShellStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    root: {
      flex: 1,
      borderRadius: ms(12),
      overflow: 'hidden',
      backgroundColor: colors.mapPickerChromeSurface,
    },
    mapLayer: {
      ...StyleSheet.absoluteFillObject,
    },
    slotTop: {
      position: 'absolute',
      top: vs(10),
      left: s(10),
      right: s(10),
      zIndex: 5,
    },
    slotBottom: {
      position: 'absolute',
      bottom: vs(10),
      left: s(10),
      right: s(10),
      zIndex: 5,
    },
    slotLeft: {
      position: 'absolute',
      left: s(10),
      top: vs(64),
      bottom: vs(10),
      justifyContent: 'flex-end',
      zIndex: 5,
    },
    slotRight: {
      position: 'absolute',
      right: s(10),
      top: vs(64),
      bottom: vs(10),
      justifyContent: 'flex-end',
      zIndex: 5,
    },
    rnmMap: {
      flex: 1,
    },
    webViewMap: {
      flex: 1,
      backgroundColor: colors.mapPickerChromeSurface,
    },
    fallback: {
      flex: 1,
      backgroundColor: colors.mapPickerChromeSurfaceMuted,
    },
  });
}
