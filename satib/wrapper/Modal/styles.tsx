import * as React from 'react';
import { Dimensions, StyleSheet } from 'react-native';

import { useColorScheme } from '@/components/useColorScheme';
import { ms } from '@/utils/scale';

export function useModalStyles() {
  const theme = useColorScheme();
  const isDark = theme === 'dark';
  const colors = React.useMemo(
    () => ({
      foreground: isDark ? '#ffffff' : '#1f2630',
      foregroundSecondary: isDark ? '#c1c7d0' : '#707a87',
      rowDivider: isDark ? 'rgba(255,255,255,0.12)' : '#e5e7eb',
      overlayBg: isDark ? '#232831' : '#f6f7f9',
      overlayColor: isDark ? 'rgba(0,0,0,0.5)' : 'rgba(0,0,0,0.32)',
      backdropColor: isDark ? 'rgba(0,0,0,0.025)' : 'rgba(0,0,0,0.02)',
    }),
    [isDark],
  );

  return React.useMemo(
    () =>
      StyleSheet.create({
        title: {
          fontSize: ms(18),
          marginBottom: ms(8),
          fontWeight: '800',
          textTransform: 'uppercase',
          color: colors.foreground,
        },
        description: {
          fontSize: ms(14),
          marginBottom: ms(16),
          fontWeight: '400',
          color: colors.foregroundSecondary,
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
          borderBottomColor: colors.rowDivider,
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
          backgroundColor: colors.overlayColor,
        },
        backdrop: {
          ...StyleSheet.absoluteFillObject,
          backgroundColor: colors.backdropColor,
        },
        container: {
          width: '100%',
          maxHeight: Dimensions.get('window').height *0.82,
          borderRadius: ms(24),
          paddingHorizontal: ms(10),
          paddingVertical: ms(10),
          backgroundColor: colors.overlayBg,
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
