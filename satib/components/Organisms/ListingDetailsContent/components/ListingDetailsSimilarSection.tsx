import { AppImage } from '@/components/Molecules/AppImage';
import { useTheme } from '@shopify/restyle';
import { SymbolView } from 'expo-symbols';
import { memo, useMemo } from 'react';
import type { ImageStyle, TextStyle, ViewStyle } from 'react-native';
import { Pressable, StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { colors as colorsConstants } from '@/constants/Colors';
import { withRuntimeSafeBlock } from '@/core/runtime';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';
import type { SimilarListingModel } from '../ListingDetailsContent.types';
import { useListingDetailsSharedStyles } from './useListingDetailsSharedStyles';

type SimilarCardStyles = {
  similarCard: ViewStyle;
  imageWrap: ViewStyle;
  similarImage: ImageStyle;
  heartHit: ViewStyle;
  similarPrice: TextStyle;
  similarTitle: TextStyle;
  similarLocation: TextStyle;
};

const SimilarCard = memo(function SimilarCard({
  item,
  onPress,
  sx,
  readOnly,
  onToggleFavorite,
  favoriteAddA11yLabel,
  favoriteRemoveA11yLabel,
  likedTint,
  outlineTint,
}: {
  item: SimilarListingModel;
  onPress: (id: string) => void;
  sx: SimilarCardStyles;
  readOnly?: boolean;
  onToggleFavorite?: (id: string) => void;
  favoriteAddA11yLabel?: string;
  favoriteRemoveA11yLabel?: string;
  likedTint: string;
  outlineTint: string;
}) {
  const heartSymbolStyles = useMemo(
    () =>
      StyleSheet.create({
        sym: { opacity: 1 },
        symPressed: { opacity: 0.65 },
      }),
    []
  );
  const showFavorite = Boolean(onToggleFavorite) && !readOnly;
  const imageBlock = (
    <View style={sx.imageWrap}>
      <AppImage
        source={{ uri: item.imageUri }}
        containerStyle={sx.similarImage}
        imageStyle={sx.similarImage}
        contentFit='cover'
      />
      {showFavorite ? (
        <Pressable
          accessibilityRole='button'
          accessibilityLabel={item.isFavorite ? favoriteRemoveA11yLabel : favoriteAddA11yLabel}
          hitSlop={ms(6)}
          onPress={() => onToggleFavorite?.(item.id)}
          style={sx.heartHit}
          testID={`details-similar-favorite-${item.id}`}
        >
          {({ pressed }) => (
            <SymbolView
              name={{
                ios: item.isFavorite ? 'heart.fill' : 'heart',
                android: item.isFavorite ? 'favorite' : 'favorite_border',
                web: item.isFavorite ? 'favorite' : 'favorite_border',
              }}
              size={s(18)}
              tintColor={item.isFavorite ? likedTint : outlineTint}
              style={pressed ? heartSymbolStyles.symPressed : heartSymbolStyles.sym}
            />
          )}
        </Pressable>
      ) : null}
    </View>
  );

  const content = (
    <>
      {imageBlock}
      <Typography weight='regular' style={sx.similarPrice}>
        {item.priceText}
      </Typography>
      <Typography weight='regular' numberOfLines={2} style={sx.similarTitle}>
        {item.title}
      </Typography>
      <Typography variant='caption' style={sx.similarLocation} numberOfLines={1}>
        {item.locationText}
      </Typography>
    </>
  );

  if (readOnly) return <View style={sx.similarCard}>{content}</View>;
  return (
    <Pressable style={sx.similarCard} onPress={() => onPress(item.id)}>
      {content}
    </Pressable>
  );
});

type Props = {
  similarTitle: string;
  emptyMessage: string;
  loadMoreLabel: string;
  similarItems: SimilarListingModel[];
  onPressSimilarItem: (id: string) => void;
  onToggleSimilarFavorite?: (id: string) => void;
  similarFavoriteAddA11yLabel?: string;
  similarFavoriteRemoveA11yLabel?: string;
  canLoadMore?: boolean;
  isLoadingMore?: boolean;
  onLoadMore?: () => void;
  readOnly?: boolean;
};

const ListingDetailsSimilarSectionBase = memo(function ListingDetailsSimilarSection({
  similarTitle,
  emptyMessage,
  loadMoreLabel,
  similarItems,
  onPressSimilarItem,
  onToggleSimilarFavorite,
  similarFavoriteAddA11yLabel,
  similarFavoriteRemoveA11yLabel,
  canLoadMore,
  isLoadingMore,
  onLoadMore,
  readOnly,
}: Props) {
  const safeSimilarItems = similarItems ?? [];
  const theme = useTheme<AppRestyleTheme>();
  const shared = useListingDetailsSharedStyles();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        similarGrid: {
          flexDirection: 'row',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          marginTop: vs(10),
          gap: s(8),
        },
        emptyState: {
          paddingVertical: vs(14),
        },
        emptyStateText: {
          color: colorsConstants.footerLink.text,
          fontSize: s(14),
          lineHeight: vs(18),
        },
        similarCard: {
          width: '48.6%',
          borderRadius: s(12),
          paddingBottom: vs(8),
          overflow: 'hidden',
        },
        imageWrap: {
          position: 'relative',
          width: '100%',
        },
        heartHit: {
          position: 'absolute',
          top: vs(6),
          right: s(6),
          zIndex: 1,
        },
        similarImage: {
          width: '100%',
          height: vs(128),
          backgroundColor: colorsConstants.footerLink.background,
        },
        similarPrice: {
          marginTop: vs(8),
          lineHeight: vs(12),
          fontSize: s(14),
          color: colorsConstants.mainColor.text,
        },
        similarTitle: {
          marginTop: vs(4),
          lineHeight: vs(14),
          fontSize: s(16),
          color: colorsConstants.mainColor.text,
        },
        similarLocation: {
          marginTop: vs(4),
          lineHeight: vs(12),
          color: colorsConstants.footerLink.text,
          fontSize: s(12),
        },
        loadMoreButton: {
          marginTop: vs(10),
          borderRadius: s(10),
          paddingVertical: vs(10),
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: colorsConstants.footerLink.background,
        },
        loadMoreText: {
          color: colorsConstants.mainColor.text,
          fontSize: s(14),
          lineHeight: vs(16),
        },
      }),
    [theme]
  );

  const cardSx: SimilarCardStyles = {
    similarCard: styles.similarCard,
    imageWrap: styles.imageWrap,
    similarImage: styles.similarImage,
    heartHit: styles.heartHit,
    similarPrice: styles.similarPrice,
    similarTitle: styles.similarTitle,
    similarLocation: styles.similarLocation,
  };
  const likedTint = theme.colors.favoriteHeartLiked;
  const outlineTint = theme.colors.favoriteHeartHeaderOutline;
  return (
    <View style={shared.section}>
      <Typography variant='title' weight='bold' style={styles.similarTitle}>{similarTitle}</Typography>
      {safeSimilarItems.length === 0 ? (
        <View style={styles.emptyState}>
          <Typography style={styles.emptyStateText}>{emptyMessage}</Typography>
        </View>
      ) : (
        <>
          <View style={styles.similarGrid}>
            {safeSimilarItems.map((item) => (
              <SimilarCard
                key={item.id}
                item={item}
                onPress={onPressSimilarItem}
                sx={cardSx}
                readOnly={readOnly}
                onToggleFavorite={onToggleSimilarFavorite}
                favoriteAddA11yLabel={similarFavoriteAddA11yLabel}
                favoriteRemoveA11yLabel={similarFavoriteRemoveA11yLabel}
                likedTint={likedTint}
                outlineTint={outlineTint}
              />
            ))}
          </View>
          {canLoadMore && !readOnly && onLoadMore ? (
            <Pressable
              style={styles.loadMoreButton}
              onPress={onLoadMore}
              disabled={Boolean(isLoadingMore)}
              testID='details-similar-load-more'
            >
              <Typography weight='medium' style={styles.loadMoreText}>
                {isLoadingMore ? '...' : loadMoreLabel}
              </Typography>
            </Pressable>
          ) : null}
        </>
      )}
    </View>
  );
});

export const ListingDetailsSimilarSection = withRuntimeSafeBlock(ListingDetailsSimilarSectionBase, {
  blockName: 'ListingDetailsSimilarSection',
});
