import React, { memo, useMemo } from 'react';
import { Pressable, StyleProp, StyleSheet, TextStyle, View, ViewStyle } from 'react-native';
import { useTheme } from '@shopify/restyle';

import type { AppRestyleTheme } from '@/theme';
import { Typography } from '@/components/Typography';
import { ms, s, vs } from '@/utils/scale';

export type DashedActionTileVariant = 'card' | 'grid';

export type DashedActionTileProps = {
  variant?: DashedActionTileVariant;
  titleLines: [string, string];
  subtitle?: string;
  disabled?: boolean;
  onPress: () => void;
  testID?: string;
  accessibilityLabel?: string;
  containerStyle?: StyleProp<ViewStyle>;
  tileStyle?: StyleProp<ViewStyle>;
  titleStyle?: StyleProp<TextStyle>;
};

export const DashedActionTile = memo(function DashedActionTile({
  variant = 'card',
  titleLines,
  subtitle,
  disabled,
  onPress,
  testID,
  accessibilityLabel,
  containerStyle,
  tileStyle,
  titleStyle,
}: DashedActionTileProps) {
  const { colors } = useTheme<AppRestyleTheme>();

  const styles = useMemo(
    () =>
      StyleSheet.create({
        tile: {
          borderRadius: ms(16),
          borderWidth: ms(1),
          borderStyle: 'dashed',
          borderColor: colors.borderSubtle,
          backgroundColor: colors.backgroundSurface,
          paddingVertical: vs(18),
          paddingHorizontal: s(16),
          alignItems: 'center',
          justifyContent: 'center',
          gap: vs(6),
        },
        tileFill: {
          flex: 1,
        },
        title: {
          color: colors.foregroundRegular,
          textAlign: 'center',
        },
        gridTitle: {
          color: colors.highlightPrimary,
          textAlign: 'center',
          fontSize: ms(14),
          lineHeight: ms(14),
        },
        subtitle: {
          color: colors.highlightPrimary,
          textAlign: 'center',
        },
        gridTile: {
          borderColor: colors.highlightPrimary,
        },
      }),
    [colors],
  );

  const content =
    variant === 'grid' ? (
      <>
        <Typography weight="semibold" style={[styles.gridTitle, titleStyle]}>
          {titleLines[0]}
        </Typography>
        <Typography weight="semibold" style={[styles.gridTitle, titleStyle]}>
          {titleLines[1]}
        </Typography>
      </>
    ) : (
      <>
        <Typography weight="bold" style={[styles.title, titleStyle]}>
          {`${titleLines[0]} ${titleLines[1]}`}
        </Typography>
        {subtitle ? <Typography style={styles.subtitle}>{subtitle}</Typography> : null}
      </>
    );

  const pressable = (
    <Pressable
      style={[styles.tile, variant === 'grid' ? styles.tileFill : undefined, tileStyle, variant === 'grid' ? styles.gridTile : null]}
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      testID={testID}
    >
      {content}
    </Pressable>
  );

  if (containerStyle) {
    return <View style={[containerStyle]}>{pressable}</View>;
  }

  return pressable;
});

