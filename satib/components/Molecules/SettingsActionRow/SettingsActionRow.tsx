import { SymbolView } from 'expo-symbols';
import React, { memo, useMemo } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { ms, s, vs } from '@/utils/scale';
import { useTheme } from '@shopify/restyle';
import { AppRestyleTheme } from '@/theme';

import type { SettingsActionRowProps } from './SettingsActionRow.types';
import { colors as colorsConstants } from '@/constants/Colors';

function toIcon(name: unknown): React.ComponentProps<typeof SymbolView>['name'] {
  return name as React.ComponentProps<typeof SymbolView>['name'];
}

const CHEVRON_RIGHT = toIcon({ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' });

function badgeShown(badgeCount: unknown): badgeCount is number {
  return typeof badgeCount === 'number' && Number.isFinite(badgeCount) && badgeCount >= 0;
}

function hasRowValue(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

export const SettingsActionRow = memo(function SettingsActionRow({
  row,
  iconColor,
  chevronColor,
}: SettingsActionRowProps) {
  const { colors } = useTheme<AppRestyleTheme>();
  const rowSurface = colors.settingsCardSurface;
  const primaryText = colors.foregroundRegular;
  const chevronTint = chevronColor ?? iconColor;

  const stylesThemed = useMemo(
    () =>
      StyleSheet.create({
        row: {
          minHeight: ms(52),
          marginVertical: vs(2),
          flexDirection: 'row',
          alignItems: 'center',
          paddingVertical: ms(6),
          paddingHorizontal: s(10),
          gap: s(4),
          backgroundColor: colorsConstants.footerLink.background,
          marginBottom: vs(2),
          borderRadius: ms(10),
        },
        rowPressed: {
          opacity: 0.82,
        },
        badge: {
          minWidth: s(22),
          height: s(22),
          borderRadius: ms(999),
          backgroundColor: colorsConstants.badge.backgroundColor,
          alignItems: 'center',
          justifyContent: 'center',
        },
        badgeLabel: {
          color: colorsConstants.badge.text,
        },
        labelText: {
          fontSize: ms(14),
          lineHeight: ms(16),
          letterSpacing: 0.6,
          color: colorsConstants.mainColor.text,
        },
        valueTextThemed: {
          fontSize: ms(16),
          lineHeight: vs(16),
          maxWidth: s(118),
          paddingHorizontal: s(5),
          textAlign:'center',
          letterSpacing: 0.6,
          color: colorsConstants.mainColor.text,
        },
      }),
    [
      colors.chatUnreadBadgeBg,
      colors.chatUnreadBadgeText,
      primaryText,
      rowSurface,
    ]
  );

  return (
    <>
      <Pressable
        accessibilityRole='button'
        accessibilityLabel={row.label}
        onPress={row.onPress}
        disabled={!row.onPress}
        style={({ pressed }) => [stylesThemed.row, pressed ? stylesThemed.rowPressed : null,row.leftImageUri ? { paddingLeft: s(5) } : { paddingLeft: s(10) }]}
        testID={`settings-row-${row.id}`}
      >
        {row.leftImageUri ? (
          <View style={styles.leftImageWrap}>
            <Image
              source={{ uri: row.leftImageUri }}
              style={styles.leftImage}
              resizeMode='contain'
              accessibilityIgnoresInvertColors
            />
          </View>
        ) : row.leftIcon ? (
          <View style={styles.left}>
            <SymbolView name={toIcon(row.leftIcon)} size={s(18)} tintColor={iconColor} />
          </View>
        ) : (
          <View />
        )}

        <View style={styles.center}>
          <Typography weight='regular' style={stylesThemed.labelText} numberOfLines={1}>
            {row.label}
          </Typography>
        </View>

        <View style={styles.right}>
          {hasRowValue(row.value) ? (
            <Typography weight='regular' style={stylesThemed.valueTextThemed} numberOfLines={1}>
              {row.value}
            </Typography>
          ) : null}

          {badgeShown(row.badgeCount) ? (
            <View
              style={stylesThemed.badge}
              accessibilityRole='image'
              accessibilityLabel={`${row.label}, ${row.badgeCount}`}
              testID={`settings-badge-${row.id}`}
            >
              <Typography weight='semibold' style={[styles.badgeText, stylesThemed.badgeLabel]}>
                {row.badgeCount}
              </Typography>
            </View>
          ) : null}
          <SymbolView name={CHEVRON_RIGHT} size={s(16)} tintColor={chevronTint} />
        </View>
      </Pressable>
    </>
  );
});

const styles = StyleSheet.create({
  left: {
    width: s(28),
    alignItems: 'center',
    justifyContent: 'center',
  },
  leftImageWrap: {
    width: s(44),
    height: s(44),
    alignItems: 'center',
    justifyContent: 'center',
  },
  leftImage: {
    width: s(44),
    height: s(44),
  },
  center: {
    flex: 1,
    paddingLeft: s(10),
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: s(4),
  },
  badgeText: {
    fontSize: ms(14),
    lineHeight: vs(14),
    paddingHorizontal:vs(6),
    letterSpacing: -0.6,
  },
});
