import React, { memo } from 'react';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
import { AppImageBackground } from '@/components/Molecules/AppImage';

import { Typography } from '@/components/Typography';

import type { HomeSubcategoryCardProps } from './HomeSubcategoryCard.types';
import { ms, s } from '@/utils/scale';
import { SUBCATEGORIES_CARD_HEIGHT } from '@/components/Organisms/HomeSubcategoriesHorizontalGridCarousel/HomeSubcategoriesHorizontalGridCarousel.utils';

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

  return (
    <Pressable
      accessibilityRole='button'
      testID={`home-subcategory-${id}`}
      onPress={onPress}
      style={({ pressed }) => [styles.pressable, pressed && styles.pressed]}
    >
      <View style={faceStyle}>
        <Typography
          variant='span'
          weight='semibold'
          style={styles.label}
          numberOfLines={1}
        >
          {label}
        </Typography>
        {image ? (
          <View style={{
            marginHorizontal: -s(10),
            top: 0,
            zIndex: -2,
            bottom: 0,
            left: 0,
            right: 0,
            position: 'absolute',
          }}>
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
    borderWidth: StyleSheet.hairlineWidth,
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
