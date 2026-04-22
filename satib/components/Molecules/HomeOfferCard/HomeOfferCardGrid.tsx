import { AppImage } from '@/components/Molecules/AppImage';
import { ListingPromoPill } from '@/components/Molecules/ListingPromoPill';
import { Typography } from '@/components/Typography';
import type { HomeSectionItem } from '@/screens/Home/Home.types';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';
import { useTheme } from '@shopify/restyle';
import { memo, useMemo } from 'react';
import type { ImageSourcePropType } from 'react-native';
import { Pressable, StyleSheet, View } from 'react-native';
import { FALLBACK_IMAGE } from '@/constants/favorites';
import { withRuntimeSafeBlock } from '@/core/runtime';
import { deriveHomeOfferCardGridPromotionVm } from './homeOfferCardGridPresentation';
import { HomeOfferPricePill } from './HomeOfferPricePill';
import { PressableLoveIsSvg } from './PressableLoveIsSvg';
import { colors as colorsConstants } from '@/constants/Colors';

export type HomeOfferCardGridProps = {
  item: HomeSectionItem;
  onPress: () => void;
  testID: string;
  cardAccessibilityLabel?: string;
  isFavorite?: boolean;
  onPressFavorite?: () => void;
  favoriteAddA11yLabel?: string;
  favoriteRemoveA11yLabel?: string;
};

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
  const imageSource = (item.image as ImageSourcePropType | ImageSourcePropType[] | undefined) ?? FALLBACK_IMAGE;

  const promoVm = useMemo(
    () => deriveHomeOfferCardGridPromotionVm(item, colors),
    [colors, item.badge, item.promotionCodes],
  );

  const themed = useMemo(() => {
    return StyleSheet.create({
      frame: {
        backgroundColor: colorsConstants.footerLink.background,
        borderColor: colorsConstants.footerLink.background,
      },
      imageFrame: {
        borderColor: promoVm.frameBorderColor,
        borderWidth: promoVm.isAdHighlighted ? 1 : 0,
        padding:s(3),
      },
      imageContainer: {
        backgroundColor: colorsConstants.footerLink.background,
      },
      subtitleColor: {
        color: colorsConstants.footerLink.text,
      },
      titleColor: {
        color: colorsConstants.mainColor.text,
      },
    });
  }, [
    colors.foregroundRegular,
    colors.foregroundSubdued,
    colors.homeOfferGridImagePlaceholderBg,
    promoVm.frameBorderColor,
  ]);

  const priceLine = useMemo(() => {
    return (item.priceText ?? '').trim();
  }, [item.priceText]);

  const subtitleText = (item.subtitle ?? '').trim();

  const mainCardA11yLabel =
    cardAccessibilityLabel ??
    (priceLine ? `${item.title}, ${priceLine}` : item.title);
  const favoriteA11yLabel = isFavorite
    ? (favoriteRemoveA11yLabel ?? FAVORITE_REMOVE_FALLBACK_A11Y_LABEL)
    : (favoriteAddA11yLabel ?? FAVORITE_ADD_FALLBACK_A11Y_LABEL);

  return (
    <View style={[styles.cardGrid,themed.imageFrame]} testID={`${testID}-root`}>
      <View style={styles.contentContainer}>
        <Pressable
          accessibilityRole='button'
          accessibilityLabel={mainCardA11yLabel}
          testID={testID}
          onPress={onPress}
          style={styles.outer}
        >
          <View style={styles.imageSpacer} />
          <View style={[styles.imageFrame]} testID={`${testID}-image-frame`}>
            <AppImage
              source={imageSource}
              fallbackSource={FALLBACK_IMAGE}
              containerStyle={[styles.imageContainer, themed.imageContainer]}
              imageStyle={styles.imageFlex}
              contentFit={!item.image ? 'contain' : 'cover'}
              onPress={onPress}
              carouselTapBehavior='none'
            />
          </View>

          {promoVm.showBadge ? (
            <View style={styles.badgePill}>
              <ListingPromoPill
                label={promoVm.badgeText}
                iconKind={promoVm.iconKind}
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
              <Typography
                weight='medium'
                testID={`${testID}-title`}
                style={[styles.titleText, showFavoriteHeart && styles.titleWithFavoriteSafeSpacing]}
                numberOfLines={2}
              >
                {item.title}
              </Typography>
            {subtitleText.length > 0 ? (
                <Typography
                  weight='light'
                  numberOfLines={1}
                  testID={`${testID}-subtitle`}
                  style={[styles.subtitleText]}
                >
                  {subtitleText}
                </Typography>
            ) : null}
          </View>
        </Pressable>

        {showFavoriteHeart ? (
          <PressableLoveIsSvg
            favoriteA11yLabel={favoriteA11yLabel}
            onPressFavorite={onPressFavorite}
            testID={testID}
            size={s(20)}
            isFavorite={isFavorite}
          />
        ) : null}
      </View>
    </View>
  );
});

export const HomeOfferCardGrid = withRuntimeSafeBlock(HomeOfferCardGridBase, {
  blockName: 'HomeOfferCardGrid',
});

export const styles = StyleSheet.create({
  /**
   * В `FlatList`/`FlashList` с `numColumns={2}` ячейка уже ~половина ширины списка.
   * `maxWidth: '50%'` относился бы к ячейке → ~25% экрана и «ломал» две колонки.
   */
  cardGrid: {
    flex: 1,
    // width: '100%',
    borderRadius: vs(10),
    // maxWidth: '50%',
    margin: vs(2),
  },
  outer: {
    marginBottom: vs(10),
    borderTopLeftRadius: s(12),
    borderTopRightRadius: s(12),
    overflow: 'hidden',
  },
  imageSpacer: {
    height: vs(160),
    overflow: 'hidden',
    borderTopLeftRadius: s(6),
    borderTopRightRadius: s(6),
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
    gap:vs(6),
    maxHeight: vs(79),
    paddingHorizontal:vs(4),
    paddingTop:vs(4)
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
    fontSize: vs(14),
    lineHeight: vs(14),
  },
  titleClamp: {
    marginVertical: vs(4),
    overflow: 'hidden',
  },
  titleText: {
    fontSize: vs(12),
    letterSpacing: -0.2,
    lineHeight: vs(12),
    textTransform: 'capitalize',
    color: colorsConstants.mainColor.text,
  },
  titleWithFavoriteSafeSpacing: {
    paddingRight: s(28),
  },
  subtitleClamp: {
    height: vs(16),
    overflow: 'hidden',
  },
  subtitleText: {
    fontSize: vs(12),
    lineHeight: vs(12),
    letterSpacing: -0.7,
    color: colorsConstants.footerLink.text,
  },
});
