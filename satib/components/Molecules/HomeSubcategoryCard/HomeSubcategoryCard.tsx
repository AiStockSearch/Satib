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
          <AppImageBackground
            source={image}
            style={styles.image}
            imageStyle={styles.image}
            contentFit='cover'
          />
        ) : null}
      </View>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  pressable: {
    borderRadius: ms(6),
    borderWidth:1,
  },
  pressed: {
    opacity: 0.9,
  },
  cardFace: {
    height: SUBCATEGORIES_CARD_HEIGHT,
    position: 'relative',
    overflow: 'hidden',
    borderRadius: ms(6),
    ...Platform.select({
      ios: {
        shadowColor: 'rgb(35, 35, 35)',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 2.5,
      },
      android: {
        elevation: 2,
      },
      default: {},
    }),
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
    position: 'absolute',
    top:0,
    zIndex:-2,
    bottom:0,
    left:0,
    right:0,
    overflow: 'hidden',
  },
});
