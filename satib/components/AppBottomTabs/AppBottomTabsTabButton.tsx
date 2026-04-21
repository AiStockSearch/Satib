import { SymbolView } from 'expo-symbols';
import React, { memo, useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useLingui } from '@lingui/react';

import { ms, s } from '@/utils/scale';
import { colors as colorsConstants } from '@/constants/Colors';

import type { Palette } from './AppBottomTabs.palette';
import type { AppBottomTabsIconBadge } from './AppBottomTabs.types';
import type { AppBottomTabsTabItem } from './AppBottomTabs.tabs';
import { styles } from './AppBottomTabs.styles';
import { Typography } from '@/components/Typography';

export type AppBottomTabsTabButtonProps = {
  item: AppBottomTabsTabItem;
  isActive: boolean;
  palette: Palette;
  onPress: () => void;
  onLongPress?: () => void;
  iconBadge?: AppBottomTabsIconBadge;
};

export const AppBottomTabsTabButton = memo(function AppBottomTabsTabButton({
  item,
  isActive,
  palette,
  onPress,
  onLongPress,
  iconBadge,
}: AppBottomTabsTabButtonProps) {
  const { i18n } = useLingui();
  const iconColor = isActive ? colorsConstants.mainColor.background : colorsConstants.footerLink.text;

  const activeEdgeStyle =
    isActive && item.activeShape === 'left'
      ? styles.activeLeft
      : isActive && item.activeShape === 'right'
        ? styles.activeRight
        : null;

  const activeWashStyle = useMemo(
    () =>
      isActive
        ? StyleSheet.create({
          wash: { backgroundColor: colorsConstants.external.text },
        }).wash
        : undefined,
    [isActive]
  );

  const badgeRingStyle = useMemo(
    () =>
      StyleSheet.create({
        ring: { backgroundColor: palette.badgeDotRing },
      }).ring,
    [palette.badgeDotRing]
  );

  const badgeFillStyle = useMemo(
    () =>
      StyleSheet.create({
        dot: { backgroundColor: palette.badgeDot },
      }).dot,
    [palette.badgeDot]
  );

  const badgeCountSurfaceStyle = useMemo(
    () =>
      StyleSheet.create({
        surface: {
          backgroundColor: colorsConstants.dangerPrimary.text,
          borderColor: colorsConstants.dangerPrimary.text,
          borderWidth: StyleSheet.hairlineWidth * 2,
        },
      }).surface,
    [colorsConstants.dangerPrimary.text]
  );

  const badgeCountTextStyle = useMemo(
    () =>
      StyleSheet.create({
        label: { color: colorsConstants.badge.text,
           fontSize: ms(10),
           lineHeight: ms(10),
           includeFontPadding: false,
           textAlignVertical: 'center' },
      }).label,
    [palette.badgeCountText]
  );

  const countLabel =
    iconBadge?.kind === 'count' ? (iconBadge.count > 99 ? '99+' : String(iconBadge.count)) : '';

  return (
    <Pressable
      accessibilityRole='button'
      accessibilityLabel={i18n._(item.label)}
      accessibilityState={isActive ? { selected: true } : {}}
      onPress={onPress}
      onLongPress={onLongPress}
      style={[styles.tabButton, isActive ? styles.tabButtonActive : null, activeWashStyle, activeEdgeStyle]}
      hitSlop={ms(8)}
      testID={`bottom-tab-${item.key}`}
    >
      <View style={styles.iconWrap}>
        <View style={styles.iconRelative}>
          <SymbolView name={item.icon} size={s(22)} tintColor={iconColor} />
          {iconBadge?.kind === 'dot' ? (
            <View
              testID={`bottom-tab-${item.key}-badge`}
              style={[styles.badgeDotOuter, badgeRingStyle]}
              accessibilityRole='image'
              accessibilityLabel={iconBadge.accessibilityLabel}
              accessible
            >
              <View
                testID={`bottom-tab-${item.key}-badge-dot`}
                style={[styles.badgeDot, badgeFillStyle]}
                accessible={false}
              />
            </View>
          ) : null}
          {iconBadge?.kind === 'count' ? (
            <View
              testID={`bottom-tab-${item.key}-badge`}
              style={[styles.badgeCountOuter, badgeCountSurfaceStyle]}
              accessibilityRole='image'
              accessibilityLabel={iconBadge.accessibilityLabel}
              accessible
            >
              <Typography weight='semibold' style={badgeCountTextStyle}>
                {countLabel}
              </Typography>
            </View>
          ) : null}
        </View>
      </View>
    </Pressable>
  );
});
