import { SymbolView } from 'expo-symbols';
import React, { memo, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { ms, s, vs } from '@/utils/scale';
import { useTheme } from '@shopify/restyle';
import { AppRestyleTheme } from '@/theme';

import type { SettingsActionRowProps } from './SettingsActionRow.types';

function toIcon(name: unknown): React.ComponentProps<typeof SymbolView>['name'] {
  return name as React.ComponentProps<typeof SymbolView>['name'];
}

const CHEVRON_RIGHT = toIcon({ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' });

export const SettingsActionRow = memo(function SettingsActionRow({
  row,
  separatorColor,
  showSeparator,
  iconColor,
  chevronColor,
}: SettingsActionRowProps) {
  const { colors } = useTheme<AppRestyleTheme>();
  const rowSurface = colors.settingsCardSurface;
  const primaryText = colors.foregroundRegular;
  const stylesThemed = useMemo(
    () =>
      StyleSheet.create({
        row: {
          minHeight: ms(52),
          flexDirection: 'row',
          alignItems: 'center',
          paddingVertical: ms(6),
          paddingHorizontal: s(10),
          gap: s(4),
          backgroundColor: rowSurface,
          marginBottom: vs(2),
          borderRadius: ms(10),
        },
        leftPlaceholder: {
          width: s(18),
          height: s(18),
          borderRadius: ms(6),
          backgroundColor: colors.modalInlineSurface,
        },
        badge: {
          minWidth: s(22),
          height: s(22),
          borderRadius: ms(999),
          backgroundColor: colors.chatUnreadBadgeBg,
          alignItems: 'center',
          justifyContent: 'center',
        },
        badgeLabel: {
          color: colors.chatUnreadBadgeText,
        },
      }),
    [colors.chatUnreadBadgeBg, colors.chatUnreadBadgeText, colors.modalInlineSurface, rowSurface]
  );
  return (
    <>
      <Pressable
        accessibilityRole='button'
        onPress={row.onPress}
        disabled={!row.onPress}
        style={({ pressed }) => [stylesThemed.row, pressed ? { opacity: 0.82 } : null]}
        testID={`settings-row-${row.id}`}
      >
        {row.leftIcon ? (
          <View style={styles.left}>
            <SymbolView name={toIcon(row.leftIcon)} size={s(18)} tintColor={iconColor} />
          </View>
        ) : (
          <View />
        )}

        <View style={styles.center}>
          <Typography variant='span' weight='regular' style={[styles.label, { color: primaryText }]} numberOfLines={1}>
            {row.label}
          </Typography>
        </View>

        <View style={styles.right}>
          {row.value ? (
            <Typography variant='span' weight='medium' style={[styles.valueText, { color: primaryText }]} numberOfLines={1}>
              {row.value}
            </Typography>
          ) : null}

          {typeof row.badgeCount === 'number' ? (
            <View
              style={stylesThemed.badge}
              accessibilityRole='image'
              accessibilityLabel={`badge-${row.id}`}
              testID={`settings-badge-${row.id}`}
            >
              <Typography variant='span' weight='semibold' style={[styles.badgeText, stylesThemed.badgeLabel]}>
                {row.badgeCount}
              </Typography>
            </View>
          ) : null}

          <SymbolView
            name={CHEVRON_RIGHT}
            size={s(16)}
            tintColor={chevronColor ?? primaryText}
          />
        </View>
      </Pressable>

      {showSeparator ? <View style={[styles.separator, { backgroundColor: separatorColor }]} /> : null}
    </>
  );
});

const styles = StyleSheet.create({
  left: {
    width: s(28),
    alignItems: 'center',
    justifyContent: 'center',
  },
  center: {
    flex: 1,
  },
  label: {
    fontSize: ms(15),
    lineHeight: ms(18),
    letterSpacing: -0.6,
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: s(4),
  },
  valueText: {
    fontSize: ms(14),
    lineHeight: vs(14),
    maxWidth: s(118),
    letterSpacing: -0.6,
  },
  badgeText: {
    fontSize: ms(14),
    lineHeight: vs(14),
    letterSpacing: -0.6,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    width: '100%',
  },
});

