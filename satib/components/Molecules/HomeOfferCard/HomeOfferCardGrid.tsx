import React, { memo, useMemo } from 'react';
import type { ImageSourcePropType } from 'react-native';
import { Pressable, StyleSheet, View } from 'react-native';
import { SymbolView } from 'expo-symbols';
import { useTheme } from '@shopify/restyle';
import { AppImage } from '@/components/Molecules/AppImage';
import { ListingPromoPill } from '@/components/Molecules/ListingPromoPill';
import { Typography } from '@/components/Typography';
import type { HomeSectionItem } from '@/screens/Home/Home.types';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

import { HOME_OFFER_CARD_GRID_MIN_HEIGHT } from './homeOfferCardGrid.constants';
import { deriveHomeOfferCardGridPromotionVm } from './homeOfferCardGridPresentation';
import { HomeOfferPricePill } from './HomeOfferPricePill';
import { withRuntimeSafeBlock } from '@/core/runtime';

export type HomeOfferCardGridProps = {
  item: HomeSectionItem;
  onPress: () => void;
  testID: string;
  /** Подпись для основной области карточки (цена + заголовок); иначе используется `item.title` (+ цена, если есть). */
  cardAccessibilityLabel?: string;
  isFavorite?: boolean;
  onPressFavorite?: () => void;
  favoriteAddA11yLabel?: string;
  favoriteRemoveA11yLabel?: string;
};

const fallbackImage = require('@/assets/images/playstore-icon.png');
const FAVORITE_ADD_FALLBACK_A11Y_LABEL = 'Добавить в избранное';
const FAVORITE_REMOVE_FALLBACK_A11Y_LABEL = 'Удалить из избранного';

const HomeOfferCardGridBase = memo(function HomeOfferCardGrid({
  item,
  onPress,
  testID,
  cardAccessibilityLabel,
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
      subtitleColor: {
        color: '#969DA3',
      },
      titleColor: {
        color: '#4CB1F3',
      },
    });
  }, [
    colors.foregroundRegular,
    colors.foregroundSubdued,
    colors.homeOfferGridImagePlaceholderBg,
    promoVm.frameBorderColor,
  ]);

  const heartSymbolStyles = useMemo(
    () =>
      StyleSheet.create({
        sym: { opacity: 1 },
        symPressed: { opacity: 0.65 },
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

  const mainCardA11yLabel =
    cardAccessibilityLabel ??
    (priceLine ? `${item.title}, ${priceLine}` : item.title);
  const favoriteA11yLabel = isFavorite
    ? (favoriteRemoveA11yLabel ?? FAVORITE_REMOVE_FALLBACK_A11Y_LABEL)
    : (favoriteAddA11yLabel ?? FAVORITE_ADD_FALLBACK_A11Y_LABEL);

  return (
    <View style={styles.cardGrid} testID={`${testID}-root`}>
      <View style={styles.contentContainer}>
        <Pressable
          accessibilityRole='button'
          accessibilityLabel={mainCardA11yLabel}
          testID={testID}
          onPress={onPress}
          style={styles.outer}
        >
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
            <View style={styles.badgePill}>
              <ListingPromoPill
                label={promoVm.badgeText}
                iconKind={promoVm.iconKind}
                backgroundColor={promoVm.badgeBgColor}
                textColor={promoVm.badgeTextColor}
                borderColor={promoVm.frameBorderColor}
                testID={`${testID}-badge`}
                sizePreset='grid'
              />
            </View>
          ) : null}

          <View style={styles.content}>
            <View style={styles.priceClamp}>
              <HomeOfferPricePill
                text={priceLine}
                isHighlighted={promoVm.isPriceHighlighted}
                highlightBgColor={promoVm.priceHighlightBgColor}
                testID={`${testID}-price`}
              />
            </View>
            <View style={styles.titleClamp}>
              <Typography weight='medium' style={[styles.titleText, themed.titleColor]} numberOfLines={2}>
                {item.title}
              </Typography>
            </View>
            {subtitleText.length > 0 ? (
              <View style={styles.subtitleClamp} testID={`${testID}-subtitle`}>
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

        {showFavoriteHeart ? (
          <Pressable
            accessibilityRole='button'
            accessibilityLabel={favoriteA11yLabel}
            hitSlop={ms(6)}
            onPress={onPressFavorite}
            style={styles.favoriteButton}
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
      </View>
    </View>
  );
});

export const HomeOfferCardGrid = withRuntimeSafeBlock(HomeOfferCardGridBase, {
  blockName: 'HomeOfferCardGrid',
});

const styles = StyleSheet.create({
  cardGrid: {
    overflow: 'visible',
    borderRadius: s(5),
    flex:1,
    maxWidth:'50%',
  },
  outer: {
    marginHorizontal: s(5),
    marginBottom: vs(10),
    borderTopLeftRadius: s(8),
    borderTopRightRadius: s(8),
    overflow:'hidden',
  },
  imageSpacer: {
    height: vs(160),
    overflow: 'hidden',
    borderTopLeftRadius: s(8),
    borderTopRightRadius: s(8),
    
  },
  imageFrame: {
    borderRadius: s(8),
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
    top: vs(4),
    left: s(4),
  },
  content: {
    paddingTop: vs(2),
    maxHeight: vs(79),
  },
  contentContainer: {
    position: 'relative',
  },
  favoriteButton: {
    position: 'absolute',
    zIndex: 210,
    top: vs(-4),
    right: s(2),
    width: s(40),
    height: s(40),
    justifyContent: 'center',
    alignItems: 'center',
  },
  priceClamp: {
    overflow: 'hidden',
  },
  titleClamp: {
    marginVertical: vs(4),
    overflow: 'hidden',
  },
  titleText: {
    fontSize: ms(14),
    letterSpacing: -0.6,
    lineHeight: vs(14),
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
