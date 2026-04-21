import { AppImage } from '@/components/Molecules/AppImage';
import { Typography } from '@/components/Typography';
import { colors as colorsConstants } from '@/constants/Colors';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';
import { useLingui } from '@lingui/react';
import { useTheme } from '@shopify/restyle';
import React, { memo, useCallback, useMemo } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  View,
  useWindowDimensions,
  type ImageStyle,
  type ViewStyle,
} from 'react-native';
import type { ListingImageModel } from '../ListingDetailsContent.types';
import { probeImageUrl } from '../utils';

type Props = {
  noMediaLabel: string;
  images: ListingImageModel[];
  activeImageIndex: number;
  onActiveImageChange: (index: number) => void;
  /** Открыть полноэкранное превью (pinch/pan) по нажатию на снимок с URL. */
  onPressHeroImage?: (uri: string) => void;
  heroImageOpenPreviewA11yLabel?: string;
};

const COMPACT_MAX_COUNT = 2;
/** ~карточка в ряду для 3+ фото */
const CAROUSEL_ITEM_WIDTH = s(248);
const CAROUSEL_ITEM_GAP = s(4);

const HeroImageItem = memo(function HeroImageItem({
  item,
  heroImageStyle,
  heroImageFillStyle,
  onPressHeroImage,
  heroImageOpenPreviewA11yLabel,
}: {
  item: ListingImageModel;
  heroImageStyle: ViewStyle;
  heroImageFillStyle: ImageStyle;
  onPressHeroImage?: (uri: string) => void;
  heroImageOpenPreviewA11yLabel?: string;
}) {
  const resolvedSource = item.uri
    ? {
        uri: item.uri,
        headers: {
          Accept: 'image/*',
        },
      }
    : item.source;

  React.useEffect(() => {
    if (!item.uri) return;
    let isCancelled = false;
    void probeImageUrl(item.uri).then((result) => {
      if (isCancelled || result.ok) return;
      console.warn(
        `[ListingDetailsHeroSection] probe failed: ${item.id} -> ${item.uri}; status=${result.status ?? 'n/a'}; contentType=${result.contentType ?? 'n/a'}; error=${result.errorMessage ?? 'n/a'}`
      );
    });
    return () => {
      isCancelled = true;
    };
  }, [item.id, item.uri]);

  const imageEl = (
    <AppImage
      source={resolvedSource}
      containerStyle={item.uri && onPressHeroImage ? { flex: 1 } : heroImageStyle}
      imageStyle={heroImageFillStyle}
      contentFit='cover'
      cachePolicy='memory-disk'
      transition={120}
      onError={() => {
        if (item.uri) {
          console.warn(`[ListingDetailsHeroSection] image failed: ${item.id} -> ${item.uri}`);
        } else {
          console.warn(`[ListingDetailsHeroSection] image failed: ${item.id} (uri is empty)`);
        }
      }}
    />
  );

  if (item.uri && onPressHeroImage) {
    return (
      <Pressable
        style={heroImageStyle}
        onPress={() => onPressHeroImage(item.uri!)}
        accessibilityRole='button'
        accessibilityLabel={heroImageOpenPreviewA11yLabel}
        testID={`listing-hero-image-${item.id}`}
      >
        {imageEl}
      </Pressable>
    );
  }

  return imageEl;
});

export const ListingDetailsHeroSection = memo(function ListingDetailsHeroSection({
  noMediaLabel,
  images,
  activeImageIndex,
  onActiveImageChange,
  onPressHeroImage,
  heroImageOpenPreviewA11yLabel,
}: Props) {
  const { i18n } = useLingui();
  const theme = useTheme<AppRestyleTheme>();
  const { width: windowWidth } = useWindowDimensions();
  const compact = images.length > 0 && images.length <= COMPACT_MAX_COUNT;
  const compactItemWidth = windowWidth;
  const carouselStride = CAROUSEL_ITEM_WIDTH + CAROUSEL_ITEM_GAP;

  const styles = useMemo(() => {
    const heroImageCarousel: ViewStyle = {
      width: CAROUSEL_ITEM_WIDTH,
      height: vs(282),
      borderRadius: s(16),
      marginHorizontal: s(2),
      borderWidth: 1,
      overflow: 'hidden',
      borderColor: 'transparent',
      backgroundColor: colorsConstants.mainColor.background,
    };
    const heroImageCompact: ViewStyle = {
      width: compactItemWidth,
      height: vs(220),
      borderRadius: 0,
      borderWidth: 0,
    };
    return {
      ...StyleSheet.create({
        heroEmpty: {
          height: vs(228),
          alignItems: 'center',
          justifyContent: 'center',
          gap: vs(10),
          paddingHorizontal: s(16),
        },
        heroEmptyImageWrap: {
          width: s(60),
          height: s(60),
          borderRadius: s(12),
          overflow: 'hidden',
        },
        heroEmptyImage: {
          width: '100%',
          height: '100%',
        },
        heroEmptyText: {
          fontSize: s(14),
          lineHeight: vs(18),
          color: theme.colors.listingDetailsTextSecondary,
          textAlign: 'center',
        },
        heroImageFill: {
          width: '100%',
          height: '100%',
        },
        dotsRow: {
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: s(6),
          marginTop: vs(8),
          padding: s(1),
          paddingHorizontal: s(2),
          borderRadius: s(999),
          backgroundColor: theme.colors.tabBarCanvasBg,
          alignSelf: 'center',
        },
        dot: {
          width: s(8),
          height: s(8),
          borderRadius: s(4),
          backgroundColor: theme.colors.listingDetailsPagerDot,
        },
        dotActive: {
          backgroundColor: theme.colors.listingDetailsPagerDotActive,
        },
        carouselContent: {
          paddingHorizontal: s(16),
        },
        heroWrap: {
          position: 'relative',
        },
      }),
      heroImageCarousel,
      heroImageCompact,
    };
  }, [compactItemWidth, theme]);

  if (images.length === 0) {
    return (
      <View
        style={[
          styles.heroEmpty,
          { backgroundColor: theme.colors.homeOfferGridImagePlaceholderBg },
        ]}
      >
        <Typography weight='medium' style={styles.heroEmptyText}>
          {noMediaLabel}
        </Typography>
      </View>
    );
  }

  const heroStyle = compact ? styles.heroImageCompact : styles.heroImageCarousel;

  const renderHeroItem = useCallback(
    ({ item }: { item: ListingImageModel }) => (
      <HeroImageItem
        item={item}
        heroImageStyle={heroStyle}
        heroImageFillStyle={styles.heroImageFill}
        onPressHeroImage={onPressHeroImage}
        heroImageOpenPreviewA11yLabel={heroImageOpenPreviewA11yLabel}
      />
    ),
    [heroImageOpenPreviewA11yLabel, heroStyle, onPressHeroImage, styles.heroImageFill]
  );

  const onMomentumScrollEnd = useCallback(
    (event: {
      nativeEvent: { layoutMeasurement: { width: number }; contentOffset: { x: number } };
    }) => {
      const offset = event.nativeEvent.contentOffset.x;
      if (compact) {
        const nextIndex = Math.round(offset / Math.max(compactItemWidth, 1));
        onActiveImageChange(Math.min(Math.max(nextIndex, 0), images.length - 1));
        return;
      }
      const nextIndex = Math.round(offset / Math.max(carouselStride, 1));
      onActiveImageChange(Math.min(Math.max(nextIndex, 0), images.length - 1));
    },
    [carouselStride, compact, compactItemWidth, images.length, onActiveImageChange]
  );

  return (
    <View style={styles.heroWrap}>
      <FlatList
        horizontal
        data={images}
        extraData={i18n.locale}
        keyExtractor={(x) => x.id}
        showsHorizontalScrollIndicator={false}
        pagingEnabled={compact}
        decelerationRate='fast'
        snapToInterval={compact ? compactItemWidth : undefined}
        snapToAlignment={compact ? 'start' : undefined}
        contentContainerStyle={compact ? undefined : styles.carouselContent}
        renderItem={renderHeroItem}
        onMomentumScrollEnd={onMomentumScrollEnd}
      />
      {images.length > 1 ? (
        <View style={styles.dotsRow} testID='listing-hero-dots'>
          {images.map((item, index) => (
            <View
              key={item.id}
              testID={`listing-hero-dot-${index}`}
              style={[styles.dot, index === activeImageIndex ? styles.dotActive : undefined]}
            />
          ))}
        </View>
      ) : null}
    </View>
  );
});
