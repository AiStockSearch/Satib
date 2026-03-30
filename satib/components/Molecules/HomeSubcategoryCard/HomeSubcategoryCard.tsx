import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppImageBackground } from '@/components/Molecules/AppImage';

import { Typography } from '@/components/Typography';

import type { HomeSubcategoryCardProps } from './HomeSubcategoryCard.types';
import { ms, s } from '@/utils/scale';
import { SUBCATEGORIES_CARD_HEIGHT } from '@/components/Organisms/HomeSubcategoriesHorizontalGridCarousel/HomeSubcategoriesHorizontalGridCarousel.utils';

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
  const faceStyle = [
    styles.cardFace,
    { width: cardWidth, backgroundColor },
  ];
  const borderColor = deriveBorderColor(backgroundColor);

  return (
    <Pressable
      accessibilityRole='button'
      testID={`home-subcategory-${id}`}
      onPress={onPress}
      style={({ pressed }) => [styles.pressable, borderColor ? { borderColor, borderWidth: 1 } : undefined, pressed && styles.pressed]}
    >
      <View style={faceStyle}>
        <Typography
          variant='span'
          weight='semibold'
          style={styles.label}
          numberOfLines={1}
          ellipsizeMode='tail'
        >
          {label}
        </Typography>
        {image ? (
          <View
            style={{
              marginHorizontal: -s(10),
              top: 0,
              zIndex: -2,
              bottom: 0,
              left: 0,
              right: 0,
              position: 'absolute',
              opacity: 0.3,
            }}
          >
            <AppImageBackground
              source={image}
              style={styles.image}
              imageStyle={styles.image}
              contentFit='cover'
            />
          </View>
        ) : null}
      </View>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  pressable: {
    borderRadius: ms(10),
    overflow: 'hidden',
  },
  pressed: {
    opacity: 0.9,
  },
  cardFace: {
    height: SUBCATEGORIES_CARD_HEIGHT,
    position: 'relative',
    overflow: 'hidden',
    borderRadius: ms(6),
  },
  label: {
    position: 'absolute',
    left: ms(13),
    right: ms(10),
    top: ms(13),
    color: '#232325',
    fontSize: ms(12),
    lineHeight: ms(16),
    fontWeight: '600',
    fontFamily: 'Inter',
    textAlign: 'left',
  },
  image: {
    flex: 1,
    overflow: 'hidden',
  },
});
