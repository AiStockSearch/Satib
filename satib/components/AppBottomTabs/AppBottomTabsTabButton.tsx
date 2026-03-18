import { SymbolView } from 'expo-symbols';
import React, { memo } from 'react';
import { Pressable, View } from 'react-native';
import { useLingui } from '@lingui/react';

import { ms, s } from '@/utils/scale';

import type { Palette } from './AppBottomTabs.palette';
import type { AppBottomTabsTabItem } from './AppBottomTabs.tabs';
import { styles } from './AppBottomTabs.styles';

export type AppBottomTabsTabButtonProps = {
  item: AppBottomTabsTabItem;
  isActive: boolean;
  palette: Palette;
  onPress: () => void;
  badgeDot?: boolean;
};

export const AppBottomTabsTabButton = memo(function AppBottomTabsTabButton({
  item,
  isActive,
  palette,
  onPress,
  badgeDot = false,
}: AppBottomTabsTabButtonProps) {
  const { i18n } = useLingui();
  const iconColor = isActive ? palette.active : palette.muted;

  const activeEdgeStyle =
    isActive && item.activeShape === 'left'
      ? styles.activeLeft
      : isActive && item.activeShape === 'right'
        ? styles.activeRight
        : null;

  return (
    <Pressable
      accessibilityRole='button'
      accessibilityLabel={i18n._(item.label)}
      accessibilityState={isActive ? { selected: true } : {}}
      onPress={onPress}
      style={[
        styles.tabButton,
        isActive ? styles.tabButtonActive : null,
        isActive ? { backgroundColor: palette.activeBg } : null,
        activeEdgeStyle,
      ]}
      hitSlop={ms(8)}
      testID={`bottom-tab-${item.key}`}
    >
      <View style={styles.iconWrap}>
        <View style={styles.iconRelative}>
          <SymbolView name={item.icon} size={s(22)} tintColor={iconColor} />
          {badgeDot ? (
            <View
              testID={`bottom-tab-${item.key}-badge`}
              style={styles.badgeDotOuter}
              accessibilityRole='image'
            >
              <View testID={`bottom-tab-${item.key}-badge-dot`} style={styles.badgeDot} />
            </View>
          ) : null}
        </View>
      </View>
    </Pressable>
  );
});
