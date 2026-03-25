import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppImageBackground } from '@/components/Molecules/AppImage';

import { Typography } from '@/components/Typography';

import type { HomeSubcategoryCardProps } from './HomeSubcategoryCard.types';
import { ms } from '@/utils/scale';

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
  },
  pressed: {
    opacity: 0.9,
  },
  cardFace: {
    height: ms(97),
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
    position: 'absolute',
    left: 0,
    top: ms(27),
    width: '100%',
    height: ms(70),
    overflow: 'hidden',
  },
});
