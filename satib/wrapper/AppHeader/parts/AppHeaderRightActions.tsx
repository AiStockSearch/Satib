import { SymbolView } from 'expo-symbols';
import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import type { AppHeaderAction } from '../AppHeader.types';
import { formatActionBadgeCount, getPressedIconStyle } from '../AppHeader.utils';
import { Text } from '@/components/Themed';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

export type AppHeaderRightActionsProps = {
  actions: AppHeaderAction[];
  iconTint: string;
  elevateOnListing: boolean;
  /** В listing — тот же фон, что у поля поиска (отдельная «плитка» под иконку). */
  /** Когда центральный заголовок в absolute (listing) — иначе блок прилипает к «назад». */
  pinTrailing?: boolean;
  /** Фон квадратной кнопки под иконкой (например, как у поля поиска на главной). */
  actionTileBackgroundColor?: string;
  /** `home` — плитка 40×40, r=5, иконка 24 (макет главной). */
  chromeLayout?: 'default' | 'home';
  buttonBorderColor: string;
  borderWidth: number;
};

export const AppHeaderRightActions = memo(function AppHeaderRightActions({
  actions,
  iconTint,
  elevateOnListing,
  pinTrailing,
  actionTileBackgroundColor,
  chromeLayout = 'default',
  buttonBorderColor,
  borderWidth,
}: AppHeaderRightActionsProps) {
  const { colors } = useTheme<AppRestyleTheme>();
  const isHome = chromeLayout === 'home';
  const tileBg = actionTileBackgroundColor ?? colors.headerSearchFieldBg;

  return (
    <View style={[styles.right, elevateOnListing && styles.sideOnTop, pinTrailing && styles.rightTrailing]}>
      {actions.slice(0, 2).map((a) => {
        const countBadge = typeof a.badge === 'number' && a.badge > 0 ? a.badge : null;
        const a11yLabel =
          countBadge != null
            ? `${a.accessibilityLabel}, ${formatActionBadgeCount(countBadge)}`
            : a.accessibilityLabel;

        const glyphSize = isHome ? s(24) : s(22);
        const tint = a.iconTint ?? iconTint;

        return (
          <Pressable
            key={a.key}
            testID={a.testID}
            accessibilityRole='button'
            accessibilityLabel={a11yLabel}
            onPress={a.onPress}
            hitSlop={ms(10)}
            style={[
              styles.iconButton,
              isHome && styles.iconButtonHome,
              { borderColor: buttonBorderColor, borderWidth, backgroundColor: tileBg },
            ]}
          >
            {({ pressed }) => (
              <View style={styles.actionIconWrap}>
                {a.renderIcon ? (
                  <View style={getPressedIconStyle(pressed)}>
                    {a.renderIcon({ tintColor: tint, pressed, size: glyphSize })}
                  </View>
                ) : (
                  <SymbolView
                    name={a.icon}
                    size={glyphSize}
                    tintColor={tint}
                    style={getPressedIconStyle(pressed)}
                  />
                )}
                {a.badge === 'dot' ? (
                  <View
                    style={[
                      styles.badgeDot,
                      { backgroundColor: colors.headerActionBadgeBg },
                      isHome && styles.badgeDotHome,
                      isHome && { borderColor: colors.headerActionBadgeDotBorder },
                    ]}
                  />
                ) : null}
                {countBadge != null ? (
                  <View
                    style={[styles.badgeCount, { backgroundColor: colors.headerActionBadgeBg }]}
                    accessibilityElementsHidden
                  >
                    <Text style={[styles.badgeCountText, { color: colors.headerActionBadgeText }]}>
                      {formatActionBadgeCount(countBadge)}
                    </Text>
                  </View>
                ) : null}
              </View>
            )}
          </Pressable>
        );
      })}
    </View>
  );
});

const styles = StyleSheet.create({
  right: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: s(6),
  },
  rightTrailing: {
    marginLeft: 'auto',
  },
  sideOnTop: {
    zIndex: 2,
  },
  iconButton: {
    width: s(36),
    height: s(36),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: ms(12),
  },
  iconButtonHome: {
    width: s(40),
    height: s(40),
    borderRadius: ms(5),
  },
  actionIconWrap: {
    minWidth: s(28),
    minHeight: vs(24),
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  badgeCount: {
    position: 'absolute',
    top: vs(-6),
    right: s(-8),
    minWidth: s(18),
    height: vs(18),
    borderRadius: ms(999),
    paddingHorizontal: s(4),
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeCountText: {
    fontSize: ms(10),
    fontWeight: '700',
    lineHeight: vs(12),
  },
  badgeDot: {
    position: 'absolute',
    top: vs(-2),
    right: s(-2),
    width: s(8),
    height: vs(8),
    borderRadius: ms(999),
  },
  badgeDotHome: {
    top: vs(2),
    right: s(2),
    width: s(4),
    height: vs(4),
    borderWidth: StyleSheet.hairlineWidth,
  },
});
