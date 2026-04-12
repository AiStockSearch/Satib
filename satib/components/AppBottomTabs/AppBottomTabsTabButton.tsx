import { SymbolView } from 'expo-symbols';
import React, { memo, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useLingui } from '@lingui/react';
import { t } from '@lingui/macro';

import { ms, s } from '@/utils/scale';

import type { Palette } from './AppBottomTabs.palette';
import type { AppBottomTabsTabItem } from './AppBottomTabs.tabs';
import { styles } from './AppBottomTabs.styles';

export type AppBottomTabsTabButtonProps = {
  item: AppBottomTabsTabItem;
  isActive: boolean;
  palette: Palette;
  onPress: () => void;
  onLongPress?: () => void;
  badgeDot?: boolean;
};

export const AppBottomTabsTabButton = memo(function AppBottomTabsTabButton({
  item,
  isActive,
  palette,
  onPress,
  onLongPress,
  badgeDot = false,
}: AppBottomTabsTabButtonProps) {
  const { i18n } = useLingui();
  const iconColor = isActive ? palette.active : palette.muted;
  const badgeAccessibilityLabel = badgeDot ? i18n._(t`Чаты, новые сообщения`) : undefined;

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
            wash: { backgroundColor: palette.activeBg },
          }).wash
        : undefined,
    [isActive, palette.activeBg]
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
          {badgeDot ? (
            <View
              testID={`bottom-tab-${item.key}-badge`}
              style={[styles.badgeDotOuter, badgeRingStyle]}
              accessibilityRole='image'
              accessibilityLabel={badgeAccessibilityLabel}
              accessible
            >
              <View
                testID={`bottom-tab-${item.key}-badge-dot`}
                style={[styles.badgeDot, badgeFillStyle]}
                accessible={false}
              />
            </View>
          ) : null}
        </View>
      </View>
    </Pressable>
  );
});
