import { useTheme } from '@shopify/restyle';
import React, { memo, useMemo } from 'react';
import type { ImageSourcePropType } from 'react-native';
import { Pressable, View, useWindowDimensions } from 'react-native';

import { AppImageBackground } from '@/components/Molecules/AppImage';
import { Typography } from '@/components/Typography';
import type { HomeSectionItem } from '@/screens/Home/Home.types';
import type { AppRestyleTheme } from '@/theme';
import { vs } from '@/utils/scale';

import {
  HOME_OFFER_CARD_FEATURED_DESIGN_H,
  createHomeOfferCardFeaturedThemedStyles,
  homeOfferCardFeaturedStaticStyles,
} from './HomeOfferCardFeatured.styles';

export type HomeOfferCardFeaturedProps = {
  item: HomeSectionItem;
  onPress: () => void;
  testID: string;
  chipLabel: string;
  ctaLabel: string;
};

import { FALLBACK_IMAGE_ADVERTISEMENT } from '@/constants/favorites';

export const HomeOfferCardFeatured = memo(function HomeOfferCardFeatured({
  item,
  onPress,
  testID,
  chipLabel,
  ctaLabel,
}: HomeOfferCardFeaturedProps) {
  const { colors } = useTheme<AppRestyleTheme>();
  const { width: windowWidth } = useWindowDimensions();

  const cardWidth = windowWidth;
  const cardHeight = vs(HOME_OFFER_CARD_FEATURED_DESIGN_H);

  const themed = useMemo(
    () =>
      createHomeOfferCardFeaturedThemedStyles(colors, {
        cardWidth,
        cardHeight,
      }),
    [cardHeight, cardWidth, colors],
  );

  const imageSource = (item.image ?? FALLBACK_IMAGE_ADVERTISEMENT) as ImageSourcePropType;

  const cardA11yLabel = `${chipLabel}. ${item.title}`;

  return (
    <View
      testID={testID}
      accessibilityLabel={cardA11yLabel}
      accessibilityHint={ctaLabel}
      style={themed.outer}
    >
      <AppImageBackground
        source={imageSource}
        // blurRadius={1}
        fallbackSource={FALLBACK_IMAGE_ADVERTISEMENT}
        style={themed.imageBackground}
        imageStyle={homeOfferCardFeaturedStaticStyles.backgroundImage}
        contentFit='cover'
      >
        <View style={themed.content}>
          <View style={themed.badge}>
            <Typography
              weight='regular'
              style={[homeOfferCardFeaturedStaticStyles.badgeTypography, themed.badgeLabel]}
            >
              {chipLabel}
            </Typography>
          </View>

          <Typography weight='bold' numberOfLines={3} style={themed.headline}>
            {item.title}
          </Typography>

          <Pressable
            accessibilityRole='button'
            accessibilityLabel={ctaLabel}
            onPress={onPress}
            style={themed.cta}
            testID={`${testID}-cta`}
          >
            <Typography
              weight='bold'
              style={[homeOfferCardFeaturedStaticStyles.ctaTypography, themed.ctaLabel]}
            >
              {ctaLabel}
            </Typography>
          </Pressable>
        </View>
      </AppImageBackground>
    </View>
  );
});
