import { SymbolView } from 'expo-symbols';
import React, { memo, useEffect, useMemo } from 'react';
import { Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@shopify/restyle';

import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

import { computeFloatingCtaLeft } from './AppBottomTabs.layout';
import { TAB_ITEMS } from './AppBottomTabs.tabs';
import type { AppBottomTabsViewProps } from './AppBottomTabs.types';
import { getBottomTabsPalette } from './AppBottomTabs.palette';
import { styles } from './AppBottomTabs.styles';
import { AppBottomTabsTabButton } from './AppBottomTabsTabButton';

export const AppBottomTabsView = memo(function AppBottomTabsView({
  activeTab,
  onTabPress,
  onTabLongPress,
  onCtaPress,
  ctaAccessibilityLabel,
  chatsIconBadge,
  favoritesIconBadge,
  visible = true,
  testID,
}: AppBottomTabsViewProps) {
  const theme = useTheme<AppRestyleTheme>();
  const insets = useSafeAreaInsets();
  const { width: windowWidth } = useWindowDimensions();

  const translateY = useSharedValue(visible ? 0 : vs(90));
  const opacity = useSharedValue(visible ? 1 : 0);

  useEffect(() => {
    translateY.value = withTiming(visible ? 0 : vs(90), {
      duration: ms(220),
      easing: Easing.out(Easing.cubic),
    });
    opacity.value = withTiming(visible ? 1 : 0, {
      duration: ms(180),
      easing: Easing.out(Easing.quad),
    });
  }, [opacity, translateY, visible]);

  const containerAnimStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
    opacity: opacity.value,
  }));

  const palette = useMemo(() => getBottomTabsPalette(theme.colors), [theme.colors]);

  const marginBottom = Math.max(insets.bottom, vs(10));
  const containerSurfaceStyle = useMemo(
    () =>
      StyleSheet.create({
        surface: {
          marginBottom,
          backgroundColor: palette.bg,
          borderColor: palette.border,
        },
      }).surface,
    [marginBottom, palette.bg, palette.border]
  );

  const ctaLeft = useMemo(() => computeFloatingCtaLeft(windowWidth), [windowWidth]);

  const ctaButtonPositionStyle = useMemo(
    () =>
      StyleSheet.create({
        pos: { left: ctaLeft },
      }).pos,
    [ctaLeft]
  );

  const ctaInnerFillStyle = useMemo(
    () =>
      StyleSheet.create({
        fill: { backgroundColor: palette.ctaInnerBg },
      }).fill,
    [palette.ctaInnerBg]
  );

  return (
    <Animated.View
      style={[styles.container, containerAnimStyle, containerSurfaceStyle]}
      testID={testID}
    >
      <View style={styles.row}>
        {TAB_ITEMS.slice(0, 2).map((item) => (
          <AppBottomTabsTabButton
            key={item.key}
            item={item}
            isActive={activeTab === item.key}
            palette={palette}
            onPress={() => onTabPress(item.key)}
            iconBadge={item.key === 'Favorites' ? favoritesIconBadge : undefined}
            onLongPress={() => onTabLongPress?.(item.key)}
          />
        ))}

        <View style={styles.ctaSpacer} />

        {TAB_ITEMS.slice(2).map((item) => (
          <AppBottomTabsTabButton
            key={item.key}
            item={item}
            isActive={activeTab === item.key}
            palette={palette}
            onPress={() => onTabPress(item.key)}
            iconBadge={item.key === 'Chats' ? chatsIconBadge : undefined}
            onLongPress={() => onTabLongPress?.(item.key)}
          />
        ))}
      </View>

      <Pressable
        onPress={onCtaPress}
        accessibilityRole='button'
        accessibilityLabel={ctaAccessibilityLabel}
        style={[styles.ctaButton, ctaButtonPositionStyle]}
        testID='bottom-tab-cta'
      >
        <View style={[styles.ctaInner, ctaInnerFillStyle]}>
          <SymbolView
            name={{ ios: 'plus', android: 'add', web: 'add' }}
            size={s(20)}
            tintColor={palette.ctaGlyph}
          />
        </View>
      </Pressable>
    </Animated.View>
  );
});
