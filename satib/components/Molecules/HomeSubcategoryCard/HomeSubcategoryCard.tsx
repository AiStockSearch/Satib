import React, { memo, useMemo } from 'react';
import { Pressable, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { AppImageBackground } from '@/components/Molecules/AppImage';

import { Typography } from '@/components/Typography';
  
import type { AppRestyleTheme } from '@/theme';
import type { HomeSubcategoryCardProps } from './HomeSubcategoryCard.types';
import {
  createHomeSubcategoryCardThemedStyles,
  homeSubcategoryCardStaticStyles,
} from './HomeSubcategoryCard.styles';
import { colors as colorsConstants } from '@/constants/Colors';

function deriveBorderColor(backgroundColor: string | undefined): string | undefined {
  if (!backgroundColor) return undefined;
  const match = backgroundColor.match(/rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/i);
  if (!match) return undefined;

  const r = Number(match[1]);
  const g = Number(match[2]);
  const b = Number(match[3]);
  if (![r, g, b].every((n) => Number.isFinite(n))) return undefined;

  const k = 0.72; // чуть темнее, чтобы бордер был "посочнее"
  const rr = Math.max(0, Math.min(255, Math.round(r * k)));
  const gg = Math.max(0, Math.min(255, Math.round(g * k)));
  const bb = Math.max(0, Math.min(255, Math.round(b * k)));
  return `rgb(${rr},${gg},${bb},0.2)`;
}

export const HomeSubcategoryCard = memo(function HomeSubcategoryCard({
  id,
  label,
  image,
  backgroundColor,
  cardWidth,
  onPress,
}: HomeSubcategoryCardProps) {
  const { colors } = useTheme<AppRestyleTheme>();
  const themed = useMemo(() => createHomeSubcategoryCardThemedStyles(colors), [colors]);

  const faceStyle = [
    homeSubcategoryCardStaticStyles.cardFace,
    { width: cardWidth, backgroundColor },
  ];
  const borderColor = deriveBorderColor(backgroundColor);

  return (
    <Pressable
      accessibilityRole='button'
      testID={`home-subcategory-${id}`}
      onPress={onPress}
      style={({ pressed }) => [
        homeSubcategoryCardStaticStyles.pressable,
        borderColor ? { borderColor, borderWidth: 1 } : undefined,
        pressed && homeSubcategoryCardStaticStyles.pressed,
      ]}
    >
      <View style={faceStyle}>
        {image ? (
          <View style={homeSubcategoryCardStaticStyles.imageBackdrop}>
            <AppImageBackground
              source={image}
              style={homeSubcategoryCardStaticStyles.image}
              imageStyle={homeSubcategoryCardStaticStyles.image}
              contentFit='contain'
            />
          </View>
        ) : null}
        {image ? (
          <View
            style={[homeSubcategoryCardStaticStyles.labelScrim]}
            pointerEvents='none'
          />
        ) : null}
        <Typography
          weight='bold'
          style={[homeSubcategoryCardStaticStyles.label, { color: colorsConstants.mainColor.text }]}
          numberOfLines={2}
          ellipsizeMode='tail'
        >
          {label}
        </Typography>
      </View>
    </Pressable>
  );
});
