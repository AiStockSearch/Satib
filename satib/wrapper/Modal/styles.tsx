import * as React from 'react';
import { StyleSheet } from 'react-native';
import { useTheme } from '@shopify/restyle';

import type { AppRestyleTheme } from '@/theme';
import { ms } from '@/utils/scale';
import { colors as colorsConstants } from '@/constants/Colors';

export function useModalStyles() {
  const theme = useTheme<AppRestyleTheme>();
  const colors = theme.colors;

  return React.useMemo(
    () =>
      StyleSheet.create({
        title: {
          fontSize: ms(18),
          marginBottom: ms(8),
          fontWeight: '800',
          textTransform: 'uppercase',
          color: colorsConstants.mainColor.text,
        },
        description: {
          fontSize: ms(14),
          marginBottom: ms(16),
          fontWeight: '400',
          color: colorsConstants.mainColor.text,
        },
        root: {
          ...StyleSheet.absoluteFillObject,
          zIndex: 1000,
        },
        itemDisabled: {
          opacity: 0.3,
        },
        itemLast: {
          borderBottomWidth: 0,
        },
        item: {
          flexDirection: 'row',
          alignItems: 'center',
          paddingVertical: ms(15),
          borderBottomWidth: 1,
          borderBottomColor: colorsConstants.mainColor.text,
        },
        bottomSheet: {
          bottom: 0,
          left: 0,
          right: 0,
          position: 'absolute',
          width: '100%',
        },
        withCenterContext: {
          justifyContent: 'center',
          alignItems: 'center',
        },
        overlay: {
          ...StyleSheet.absoluteFillObject,
          zIndex: 1000,
          backgroundColor: colors.modalWrapperOverlayScrim,
        },
        backdrop: {
          ...StyleSheet.absoluteFillObject,
          backgroundColor: colors.modalWrapperBackdropTint,
        },
        container: {
          width: '100%',
          borderRadius: ms(24),
          paddingHorizontal: ms(10),
          paddingVertical: ms(10),
          backgroundColor: colorsConstants.mainColor.background,
        },
        bottomSheetContainer: {
          borderBottomLeftRadius: 0,
          borderBottomRightRadius: 0,
        },
        centeredContainer: {
          alignSelf: 'center',
        },
        nonScrollContent: {
          justifyContent: 'center',
          alignItems: 'center',
          paddingBottom: ms(24),
        },
        scrollContent: {
          flexGrow: 1,
          justifyContent: 'center',
          alignItems: 'center',
          paddingBottom: ms(24),
        },
        centeredScrollContent: {
          justifyContent: 'center',
        },
      }),
    [colors],
  );
}
