import React, { memo, useMemo } from 'react';
import type { ImageSourcePropType } from 'react-native';
import { Pressable, StyleSheet, View } from 'react-native';
import { SymbolView } from 'expo-symbols';
import { useTheme } from '@shopify/restyle';
import { SvgXml } from 'react-native-svg';
import { AppImage } from '@/components/Molecules/AppImage';
import { Typography } from '@/components/Typography';
import type { HomeSectionItem } from '@/screens/Home/Home.types';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

import { HOME_RECOMMENDATIONS_GRID_MIN_HEIGHT } from '@/components/Organisms/HomeRecommendationsGrid/homeRecommendationsGrid.constants';
import { deriveHomeOfferCardGridPromotionVm } from './homeOfferCardGridPresentation';
import { buildBadgeIconXml } from './buildBadgeIconXml';
import { HomeOfferPricePill } from './HomeOfferPricePill';

export type HomeOfferCardGridProps = {
  item: HomeSectionItem;
  onPress: () => void;
  testID: string;
  isFavorite?: boolean;
  onPressFavorite?: () => void;
  favoriteAddA11yLabel?: string;
  favoriteRemoveA11yLabel?: string;
};

const fallbackImage = require('@/assets/images/playstore-icon.png');

export const HomeOfferCardGrid = memo(function HomeOfferCardGrid({
  item,
  onPress,
  testID,
  isFavorite = false,
  onPressFavorite,
  favoriteAddA11yLabel,
  favoriteRemoveA11yLabel,
}: HomeOfferCardGridProps) {
  const { colors } = useTheme<AppRestyleTheme>();
  const showFavoriteHeart = Boolean(onPressFavorite);
  const imageSource = (item.image as ImageSourcePropType | ImageSourcePropType[] | undefined) ?? fallbackImage;

  const promoVm = useMemo(
    () => deriveHomeOfferCardGridPromotionVm(item, colors),
    [colors, item.badge, item.promotionCodes],
  );

  const themed = useMemo(() => {
    return StyleSheet.create({
      frame: {
        backgroundColor: colors.homeOfferGridImagePlaceholderBg,
        borderColor: promoVm.frameBorderColor,
      },
      imageContainer: {
        backgroundColor: colors.homeOfferGridImagePlaceholderBg,
      },
      badgePill: {
        backgroundColor: promoVm.badgeBgColor,
        borderColor: promoVm.frameBorderColor,
      },
      badgeText: {
        color: promoVm.badgeTextColor,
      },
      priceHighlight: {
        backgroundColor: promoVm.priceHighlightBgColor,
      },
      subtitleColor: {
        color: colors.foregroundSubdued,
      },
      titleColor: {
        color: colors.foregroundRegular,
      },
    });
  }, [
    colors.foregroundRegular,
    colors.foregroundSubdued,
    colors.homeOfferGridImagePlaceholderBg,
    promoVm.badgeBgColor,
    promoVm.badgeTextColor,
    promoVm.frameBorderColor,
    promoVm.priceHighlightBgColor,
  ]);

  const heartSymbolStyles = useMemo(
    () =>
      StyleSheet.create({
        sym: { opacity: 1 },
        symPressed: { opacity: 0.65 },
      }),
    []
  );

  const heartHitStyle = useMemo(
    () =>
      StyleSheet.create({
        hit: {
          position: 'absolute',
          zIndex: 210,
          top: vs(10),
          right: s(10),
        },
      }),
    []
  );

  const priceLine = useMemo(() => {
    const raw = (item.priceText ?? '').trim();
    if (!raw) return '';
    if (item.priceKind && item.priceKind !== 'fixed') return raw;
    const currency = (item.currencyCode ?? '').trim();
    if (!currency) return raw;
    return `${raw} ${currency}`;
  }, [item.currencyCode, item.priceKind, item.priceText]);

  const subtitleText = (item.subtitle ?? '').trim();

  return (
    <View style={styles.cardGrid} testID='home-offer-card-grid'>
      <View style={styles.outer}>
        <View style={styles.imageSpacer} />
        <View style={[styles.imageFrame, themed.frame]}>
          <AppImage
            source={imageSource}
            fallbackSource={fallbackImage}
            containerStyle={[styles.imageContainer, themed.imageContainer]}
            imageStyle={styles.imageFlex}
            contentFit={!item.image ? 'contain' : 'cover'}
          />
        </View>

          {promoVm.showBadge ? (
            <View style={[styles.badgePill, themed.badgePill]} testID='home-offer-card-grid-badge'>
              <SvgXml xml={buildBadgeIconXml} width={vs(10)} height={vs(10)} />
              <Typography weight='semibold' style={[styles.badgeText, themed.badgeText]} numberOfLines={1}>
                {promoVm.badgeText}
              </Typography>
            </View>
          ) : null}
        {showFavoriteHeart ? (
          <Pressable
            accessibilityRole='button'
            accessibilityLabel={isFavorite ? favoriteRemoveA11yLabel : favoriteAddA11yLabel}
            hitSlop={ms(6)}
            onPress={onPressFavorite}
            style={heartHitStyle.hit}
            testID={`${testID}-favorite`}
          >
            {({ pressed }) => (
              <SymbolView
                name={{
                  ios: isFavorite ? 'heart.fill' : 'heart',
                  android: isFavorite ? 'favorite' : 'favorite_border',
                  web: isFavorite ? 'favorite' : 'favorite_border',
                }}
                size={s(18)}
                tintColor={isFavorite ? colors.favoriteHeartLiked : colors.favoriteHeartHeaderOutline}
                style={pressed ? heartSymbolStyles.symPressed : heartSymbolStyles.sym}
              />
            )}
          </Pressable>
        ) : null}
        <Pressable accessibilityRole='button' testID={testID} onPress={onPress}>
          <View style={styles.content}>
            <View style={styles.priceClamp}>
              <HomeOfferPricePill
                text={priceLine}
                isHighlighted={promoVm.isPriceHighlighted}
                highlightBgColor={promoVm.priceHighlightBgColor}
                testID='home-offer-card-grid-price-highlight'
              />
            </View>
            <View style={styles.titleClamp}>
              <Typography weight='bold' style={[styles.titleText, themed.titleColor]} numberOfLines={2}>
                {item.title}
              </Typography>
            </View>
            {subtitleText.length > 0 ? (
              <View style={styles.subtitleClamp} testID='home-offer-card-grid-subtitle'>
                <Typography
                  weight='regular'
                  numberOfLines={1}
                  style={[styles.subtitleText, themed.subtitleColor]}
                >
                  {subtitleText}
                </Typography>
              </View>
            ) : null}
          </View>
        </Pressable>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  cardGrid: {
    overflow: 'hidden',
    minHeight: HOME_RECOMMENDATIONS_GRID_MIN_HEIGHT,
    borderRadius: s(5),
    width: '50%',
  },
  outer: {
    marginHorizontal: s(5),
    marginBottom: vs(10),
    overflow: 'hidden',
    borderTopLeftRadius: s(8),
    borderTopRightRadius: s(8),
  },
  imageSpacer: {
    height: vs(160),
    overflow: 'hidden',
    borderTopLeftRadius: s(8),
    borderTopRightRadius: s(8),
  },
  imageFrame: {
    borderRadius: s(8),
    backgroundColor: 'red',
    height: vs(160),
    position: 'absolute',
    zIndex: 100,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    marginHorizontal: -s(10),
  },
  imageContainer: {
    flex: 1,
  },
  imageFlex: {
    flex: 1,
  },
  badgePill: {
    position: 'absolute',
    zIndex: 200,
    top: vs(10),
    left: s(10),
    paddingHorizontal: s(6),
    paddingVertical: vs(4),
    borderRadius: s(999),
    flexDirection: 'row',
    gap: s(4),
    borderWidth: StyleSheet.hairlineWidth,
  },
  badgeText: {
    fontSize: s(12),
    lineHeight: vs(12),
    letterSpacing: -0.2,
  },
  content: {
    paddingTop: vs(2),
    maxHeight: vs(79),
  },
  priceClamp: {
    overflow: 'hidden',
  },
  titleClamp: {
    marginVertical: vs(4),
    overflow: 'hidden',
  },
  titleText: {
    fontSize: ms(16),
    letterSpacing: -0.6,
    lineHeight: vs(16),
    textTransform: 'capitalize',
  },
  subtitleClamp: {
    height: vs(16),
    overflow: 'hidden',
  },
  subtitleText: {
    fontSize: ms(12),
    lineHeight: vs(13),
  },
});
