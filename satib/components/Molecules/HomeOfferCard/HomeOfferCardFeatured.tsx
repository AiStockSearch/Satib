import React, { memo } from 'react';
import { View, Pressable, StyleSheet, Dimensions, ImageBackground } from 'react-native';

import { Typography } from '@/components/Typography';
import type { HomeSectionItem } from '@/screens/Home/Home.types';
import { s, vs } from '@/utils/scale';

export type HomeOfferCardFeaturedProps = {
  item: HomeSectionItem;
  onPress: () => void;
  testID: string;
  ctaLabel: string;
};

const promoTheme = {
  surface: '#E8F7FA',
  badgeBg: 'rgba(74, 144, 226, 0.1)',
  badgeText: '#2B5BA5',
  headline: '#333333',
  subtitle: 'rgba(51, 51, 51, 0.68)',
  ctaBg: '#4A90E2',
  ctaText: '#FFFFFF',
};

export const HomeOfferCardFeatured = memo(function HomeOfferCardFeatured({
  item,
  onPress,
  testID,
  ctaLabel,
}: HomeOfferCardFeaturedProps) {
  const image = require('@/assets/images/downloadImage.png');
  const badgeText = item.badge ?? 'Для бизнеса';

  return (
    <Pressable
      accessibilityRole='button'
      accessibilityHint={ctaLabel}
      testID={testID}
      onPress={onPress}
      style={({ pressed }) => [styles.featuredPressable, pressed && styles.featuredPressed]}
    >
      <ImageBackground
        source={image}
        style={styles.imageFill}
        imageStyle={styles.imageFill}
      >

      <View style={styles.row}>
        <View style={styles.centerContent}>

          <View style={styles.badge}>
            <Typography variant='caption' weight='regular' style={styles.badgeText}>
              {badgeText}
            </Typography>
          </View>

<View style={{marginBottom:vs(10),marginTop:vs(4)}}>
          <View style={styles.titleContainer}>
            <Typography variant='span' numberOfLines={2} weight='bold' style={styles.title}>
              {item.title}
            </Typography>
          </View>
          {item.subtitle ? (
            <View style={styles.subtitleContainer}>
              <Typography variant='span' numberOfLines={2} weight='regular' style={styles.subtitle}>
                {item.subtitle}
              </Typography>
            </View>
          ) : null}
</View>
          <View style={styles.cta} pointerEvents='none'>
            <Typography variant='button' weight='semibold' style={styles.ctaText}>
              {ctaLabel}
            </Typography>
          </View>
        </View>
      </View>
      </ImageBackground>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  featuredPressable: {
    width: '100%',
    flex: 1,
    borderRadius: s(18),
    overflow: 'hidden',
    backgroundColor: promoTheme.surface,
  },
  featuredPressed: {
    opacity: 0.92,
  },
  imageFill: {
    flex: 1,
  },
  row: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: s(10),
    width: Dimensions.get('window').width / 2-s(10),
    justifyContent: 'center',

  },
  centerContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  left: {
    flex: 1,
  },
  badge: {
    borderRadius: s(999),
    paddingHorizontal: s(10),
    paddingVertical: vs(1),
    backgroundColor: 'rgba(122, 178, 244, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.5)',
  },
  badgeText: {
    textAlign: 'center',
    fontSize: 10,
  },
  titleContainer: {
    minHeight: vs(20),
    marginTop: vs(8),
    overflow: 'hidden',
  },
  title: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: vs(16),
    color: promoTheme.headline,
  },
  subtitleContainer: {
    minHeight: vs(42),
    overflow: 'hidden',
  },
  subtitle: {
    marginTop: vs(6),
    fontSize: 14,
    textAlign: 'center',
    lineHeight: vs(14),
    color: promoTheme.subtitle,
  },
  cta: {
    alignItems: 'center',
    borderRadius: s(12),
    height: vs(34),
    width:s(140),
    justifyContent: 'center',
    backgroundColor: promoTheme.ctaBg,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.5)',
  },
  ctaText: {
    color: promoTheme.ctaText,
    textAlign: 'center',
  },
  right: {
    width: s(120),
    height: vs(120),
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
});

