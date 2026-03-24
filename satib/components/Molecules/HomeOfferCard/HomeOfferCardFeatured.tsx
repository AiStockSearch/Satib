import React, { memo, useMemo } from 'react';
import { View, Pressable, StyleSheet, Dimensions } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { AppImageBackground } from '@/components/Molecules/AppImage';
import { Typography } from '@/components/Typography';
import type { HomeSectionItem } from '@/screens/Home/Home.types';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';

export type HomeOfferCardFeaturedProps = {
  item: HomeSectionItem;
  onPress: () => void;
  testID: string;
  ctaLabel: string;
};

export const HomeOfferCardFeatured = memo(function HomeOfferCardFeatured({
  item,
  onPress,
  testID,
  ctaLabel,
}: HomeOfferCardFeaturedProps) {
  const { colors } = useTheme<AppRestyleTheme>();
  const image = require('@/assets/images/downloadImage.png');
  const badgeText = item.badge ?? 'Для бизнеса';

  const dynamic = useMemo(
    () => ({
      surface: { backgroundColor: colors.homeOfferFeaturedSurface },
      badge: {
        backgroundColor: colors.homeOfferFeaturedBadgeBg,
        borderColor: colors.homeOfferFeaturedBadgeBorder,
      },
      badgeText: { color: colors.homeOfferFeaturedBadgeText },
      title: { color: colors.homeOfferFeaturedHeadline },
      subtitle: { color: colors.homeOfferFeaturedSubtitle },
      cta: {
        backgroundColor: colors.homeOfferFeaturedCtaBg,
        borderColor: colors.homeOfferFeaturedCtaBorder,
      },
      ctaText: { color: colors.homeOfferFeaturedCtaText },
    }),
    [colors]
  );

  return (
    <Pressable
      accessibilityRole='button'
      accessibilityHint={ctaLabel}
      testID={testID}
      onPress={onPress}
      style={({ pressed }) => [
        styles.featuredPressable,
        dynamic.surface,
        pressed && styles.featuredPressed,
      ]}
    >
      <AppImageBackground
        source={image}
        style={styles.imageFill}
        imageStyle={styles.imageFill}
        contentFit='cover'
      >
        <View style={styles.row}>
          <View style={styles.centerContent}>
            <View style={[styles.badge, dynamic.badge]}>
              <Typography variant='caption' weight='regular' style={[styles.badgeText, dynamic.badgeText]}>
                {badgeText}
              </Typography>
            </View>

            <View style={styles.titleBlock}>
              <View style={styles.titleContainer}>
                <Typography variant='span' numberOfLines={2} weight='bold' style={[styles.title, dynamic.title]}>
                  {item.title}
                </Typography>
              </View>
              {item.subtitle ? (
                <View style={styles.subtitleContainer}>
                  <Typography
                    variant='span'
                    numberOfLines={2}
                    weight='regular'
                    style={[styles.subtitle, dynamic.subtitle]}
                  >
                    {item.subtitle}
                  </Typography>
                </View>
              ) : null}
            </View>
            <View style={[styles.cta, dynamic.cta]} pointerEvents='none'>
              <Typography variant='button' weight='semibold' style={[styles.ctaText, dynamic.ctaText]}>
                {ctaLabel}
              </Typography>
            </View>
          </View>
        </View>
      </AppImageBackground>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  featuredPressable: {
    width: '100%',
    flex: 1,
    borderRadius: s(18),
    overflow: 'hidden',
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
    width: Dimensions.get('window').width / 2 - s(10),
    justifyContent: 'center',
  },
  centerContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleBlock: {
    marginBottom: vs(10),
    marginTop: vs(4),
  },
  badge: {
    borderRadius: s(999),
    paddingHorizontal: s(10),
    paddingVertical: vs(1),
    borderWidth: 1,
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
  },
  cta: {
    alignItems: 'center',
    borderRadius: s(12),
    height: vs(34),
    width: s(140),
    justifyContent: 'center',
    borderWidth: 1,
  },
  ctaText: {
    textAlign: 'center',
  },
});
