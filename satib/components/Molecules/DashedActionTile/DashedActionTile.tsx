import React, { memo, useMemo } from 'react';
import { Pressable, StyleProp, StyleSheet, TextStyle, View, ViewStyle } from 'react-native';

import { Typography } from '@/components/Typography';
import { ms, s, vs } from '@/utils/scale';
import { colors as colorsConstants } from '@/constants/Colors';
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


const styles =  StyleSheet.create({
  tile: {
    borderRadius: ms(16),
    borderWidth: ms(1),
    borderStyle: 'dashed',
    borderColor: colorsConstants.footerLink.text,
    backgroundColor: colorsConstants.footerLink.background,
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
    color: colorsConstants.mainColor.text,
    textAlign: 'center',
  },
  gridTitle: {
    color: colorsConstants.external.text,
    textAlign: 'center',
    fontSize: ms(14),
    lineHeight: ms(14),
  },
  subtitle: {
    color: colorsConstants.footerLink.text,
    textAlign: 'center',
  },
  gridTile: {
    borderColor: colorsConstants.external.text,
  },
})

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

