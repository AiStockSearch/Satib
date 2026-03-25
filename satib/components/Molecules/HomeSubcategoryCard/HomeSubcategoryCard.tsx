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
  const faceStyle = [styles.cardFace, { backgroundColor }];

  return (
    <Pressable
      accessibilityRole='button'
      testID={`home-subcategory-${id}`}
      onPress={onPress}
      style={({ pressed }) => [
        styles.pressable,
        {
          width: cardWidth,
          backgroundColor: '#fff',
          margin: ms(4),
          minHeight: ms(115),
          opacity: pressed ? 0.9 : 1,
        },
      ]}
    >
      {image ? (
        <AppImageBackground source={image} style={faceStyle} contentFit='cover'>
          <View style={styles.labelSlot}>
            <Typography variant='span' weight='semibold' style={styles.label} numberOfLines={2}>
              {label}
            </Typography>
          </View>
        </AppImageBackground>
      ) : (
        <View style={faceStyle}>
          <View style={styles.labelSlot}>
            <Typography variant='span' weight='semibold' style={styles.label} numberOfLines={2}>
              {label}
            </Typography>
          </View>
        </View>
      )}
    </Pressable>
  );
});

const styles = StyleSheet.create({
  pressable: {
    borderRadius: ms(8),
    overflow: 'hidden',
  },
  cardFace: {
    flex: 1,
    position: 'relative',
    borderRadius: ms(8),
    overflow: 'hidden',
  },
  labelSlot: {
    position: 'absolute',
    left: 12,
    top: 12,
    zIndex: 1,
  },
  label: {
    textAlign: 'left',
    color: '#0F1724',
    fontSize: ms(12),
    lineHeight: ms(14),
    fontWeight: '600',
    fontFamily: 'Inter',
    textTransform: 'uppercase',
  },
});
