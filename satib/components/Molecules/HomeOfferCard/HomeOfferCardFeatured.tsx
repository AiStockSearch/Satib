import React, { memo, useMemo } from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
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
  const priceText = item.badge ?? '278 878 сум';
  const descriptionText = item.title;
  const locationText = item.subtitle ?? 'Ташкент, Алмазарский р-н';

  const dynamic = useMemo(
    () => ({
      surface: { backgroundColor: 'transparent', borderWidth: 1, borderColor: colors.advertisementListItemHintBorder },
      price: { color: colors.figmaTextPrimary },
      description: { color: colors.figmaTextPrimary },
      location: { color: colors.figmaTextTertiary },
      pagerDot: { backgroundColor: 'rgba(255, 255, 255, 0.6)' },
      pagerDotActive: { backgroundColor: colors.backgroundRegular },
      iconStroke: { borderColor: colors.figmaTextTertiary },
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
        styles.card,
        dynamic.surface,
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.imageFrame}>
        <AppImageBackground
          source={image}
          style={styles.imageFrame}
          imageStyle={styles.imageAsset}
          contentFit='cover'
        >
          <View style={styles.pager} pointerEvents='none'>
            <View style={[styles.pagerActive, dynamic.pagerDotActive]} />
            <View style={[styles.pagerDot, dynamic.pagerDot]} />
            <View style={[styles.pagerDot, dynamic.pagerDot]} />
            <View style={[styles.pagerDot, dynamic.pagerDot]} />
            <View style={[styles.pagerDot, dynamic.pagerDot]} />
          </View>
        </AppImageBackground>
      </View>

      <View style={styles.metaRow}>
        <Typography variant='span' weight='bold' style={[styles.price, dynamic.price]} numberOfLines={1}>
          {priceText}
        </Typography>
        <View style={styles.iconBox} pointerEvents='none'>
          <View style={[styles.iconStroke, dynamic.iconStroke]} />
        </View>
      </View>

      <Typography
        weight='medium'
        style={[styles.description, dynamic.description]}
        numberOfLines={2}
      >
        {descriptionText}
      </Typography>

      <Typography variant='span' weight='regular' style={[styles.location, dynamic.location]} numberOfLines={1}>
        {locationText}
      </Typography>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  card: {
    width: s(166),
    height: vs(275),
    position: 'relative',
  },
  pressed: {
    opacity: 0.92,
  },
  imageFrame: {
    width: s(166),
    height: vs(190),
    borderRadius: s(5),
    overflow: 'hidden',
  },
  imageAsset: {
    position: 'absolute',
    width: s(297),
    height: vs(222),
    left: -s(65),
    top: 0,
  },
  pager: {
    position: 'absolute',
    bottom: vs(6),
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: s(3),
  },
  pagerDot: {
    width: s(5),
    height: s(5),
    borderRadius: s(999),
  },
  pagerActive: {
    width: s(10),
    height: s(5),
    borderRadius: s(5),
  },
  metaRow: {
    marginTop: vs(6),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: vs(18),
  },
  iconBox: {
    width: s(18),
    height: s(18),
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconStroke: {
    width: s(13.5),
    height: vs(11.52),
    borderWidth: 1.13,
    borderRadius: s(2),
  },
  price: {
    fontSize: 16,
    lineHeight: vs(18),
  },
  description: {
    marginTop: vs(4),
    fontSize: 14,
    lineHeight: vs(14),
    width: s(166),
  },
  location: {
    marginTop: vs(2),
    fontSize: 14,
    lineHeight: vs(14),
  },
});
