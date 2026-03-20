import React, { memo } from 'react';
import type { ImageSourcePropType } from 'react-native';
import { Image, Pressable, StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { View as ThemedView } from '@/components/Themed';
import type { HomeSectionItem } from '@/screens/Home/Home.types';
import { s, vs } from '@/utils/scale';

export type HomeOfferCardGridProps = {
  item: HomeSectionItem;
  onPress: () => void;
  testID: string;
};

const fallbackImage = require('@/assets/images/downloadImage.png');

export const HomeOfferCardGrid = memo(function HomeOfferCardGrid({
  item,
  onPress,
  testID,
}: HomeOfferCardGridProps) {
  const image = item.image as ImageSourcePropType | undefined;

  return (
    <Pressable accessibilityRole='button' testID={testID} onPress={onPress}>
      <ThemedView style={styles.cardGrid} lightColor='#fff' darkColor='rgba(255,255,255,0.06)'>
        {image ?
          <View style={styles.imageFrame}>
            <Image source={fallbackImage||image} style={styles.imageGrid} resizeMode='cover' />
          </View>
          : null}

        <View style={styles.content}>
          <View style={styles.priceClamp}>
            <Typography
              variant='caption'
              weight='medium'
              style={styles.priceText}
              numberOfLines={1}
            >
              {item.priceText||'0.00'} {item.currencyCode||'сум'}
            </Typography>
          </View>
          <View style={styles.titleClamp}>
            <Typography
              variant='caption'
              weight='medium'
              style={styles.titleText}
              numberOfLines={2}
            >
              {item.title}
            </Typography>
          </View>
          <View style={styles.subtitleClamp}>
            <Typography
              variant='caption'
              lightColor='rgba(0,0,0,0.55)'
              darkColor='rgba(255,255,255,0.6)'
              numberOfLines={1}
              style={styles.subtitleText}
            >
              {item.subtitle}
            </Typography>
          </View>
        </View>
      </ThemedView>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  cardGrid: {
    width: '100%',
    borderRadius: s(14),
    overflow: 'hidden',
    marginBottom: vs(12),
  },
  imageGrid: {
    width: '100%',
    height: vs(164),
  },
  imageFrame: {
    borderRadius: 8,
    overflow: 'hidden',
    height: vs(164),
    backgroundColor: 'rgba(0,0,0,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.12)',
    marginBottom: vs(8),
  },
  content: {
    // paddingVertical: vs(12),
  },
  priceClamp: {
    height: vs(18),
    overflow: 'hidden',
  },
  priceText: {
    flex: 1,
  },
  titleClamp: {
    height: vs(28),
    overflow: 'hidden',
  },
  titleText: {
    flex: 1,
    lineHeight: vs(12),
  },
  subtitleClamp: {
    height: vs(14),
    top: -4,
    overflow: 'hidden',
  },
  subtitleText: {
    flex: 1,
  },
  badge: {
    alignSelf: 'flex-start',
    borderRadius: s(999),
    paddingHorizontal: s(10),
    paddingVertical: vs(6),
  },
  badgeText: {
    textAlign: 'center',
  },
  title: {
    marginTop: vs(2),
    lineHeight: vs(12),
  },
  titleWithBadge: {
    marginTop: vs(10),
  },
  subtitle: {
    marginTop: vs(6),
  },
});

