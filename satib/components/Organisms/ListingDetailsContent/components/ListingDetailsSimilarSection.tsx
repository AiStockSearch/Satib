import React, { memo, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import type { ImageStyle, TextStyle, ViewStyle } from 'react-native';
import { SymbolView } from 'expo-symbols';
import { useTheme } from '@shopify/restyle';
import { AppImage } from '@/components/Molecules/AppImage';

import { Typography } from '@/components/Typography';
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
      <Typography variant='body' weight='bold' style={sx.similarPrice}>
        {item.priceText}
      </Typography>
      <Typography variant='body' weight='medium' numberOfLines={2} style={sx.similarTitle}>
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
  similarItems: SimilarListingModel[];
  onPressSimilarItem: (id: string) => void;
  onToggleSimilarFavorite?: (id: string) => void;
  similarFavoriteAddA11yLabel?: string;
  similarFavoriteRemoveA11yLabel?: string;
  readOnly?: boolean;
};

const ListingDetailsSimilarSectionBase = memo(function ListingDetailsSimilarSection({
  similarTitle,
  emptyMessage,
  similarItems,
  onPressSimilarItem,
  onToggleSimilarFavorite,
  similarFavoriteAddA11yLabel,
  similarFavoriteRemoveA11yLabel,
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
          color: theme.colors.listingDetailsTextSecondary,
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
          backgroundColor: theme.colors.listingDetailsSimilarImagePlaceholder,
        },
        similarPrice: { marginTop: vs(8), 
          // marginHorizontal: s(8), 
          lineHeight: vs(16),
          fontSize: s(16) },
        similarTitle: { marginTop: vs(4),
          lineHeight: vs(14),
          //  marginHorizontal: s(8),
            fontSize: 14 },
        similarLocation: {
          marginTop: vs(4),
          lineHeight: vs(12),
          // marginHorizontal: s(8),
          color: theme.colors.listingDetailsTextSecondary,
          fontSize: s(12),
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
      <Typography variant='title' weight='bold'>{similarTitle}</Typography>
      {safeSimilarItems.length === 0 ? (
        <View style={styles.emptyState}>
          <Typography style={styles.emptyStateText}>{emptyMessage}</Typography>
        </View>
      ) : (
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
      )}
    </View>
  );
});

export const ListingDetailsSimilarSection = withRuntimeSafeBlock(ListingDetailsSimilarSectionBase, {
  blockName: 'ListingDetailsSimilarSection',
});
