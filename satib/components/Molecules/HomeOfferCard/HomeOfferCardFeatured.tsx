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
  ctaLabel: string;
};

const fallbackImage = require('@/assets/images/downloadImage.png');

export const HomeOfferCardFeatured = memo(function HomeOfferCardFeatured({
  item,
  onPress,
  testID,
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

  const chipLabel = item.badge?.trim() ? item.badge : 'Для бизнеса';
  const imageSource = (item.image ?? fallbackImage) as ImageSourcePropType;

  return (
    <View
      testID={testID}
      accessibilityHint={ctaLabel}
      style={themed.outer}
    >
      <AppImageBackground
        source={imageSource}
        blurRadius={2}
        fallbackSource={fallbackImage}
        style={themed.imageBackground}
        imageStyle={homeOfferCardFeaturedStaticStyles.backgroundImage}
        contentFit='cover'
      >
        <View style={themed.content}>
          <View style={themed.badge}>
            <Typography
              variant='span'
              weight='regular'
              style={[homeOfferCardFeaturedStaticStyles.badgeTypography, themed.badgeLabel]}
            >
              {chipLabel}
            </Typography>
          </View>

          <Typography weight='bold' numberOfLines={3} style={themed.headline}>
            {item.title}
          </Typography>

          <Pressable onPress={onPress} style={themed.cta}>
            <Typography
              weight='regular'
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
