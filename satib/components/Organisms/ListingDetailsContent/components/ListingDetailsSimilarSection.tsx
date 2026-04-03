import React, { memo, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import type { ImageStyle, TextStyle, ViewStyle } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { AppImage } from '@/components/Molecules/AppImage';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';

import type { SimilarListingModel } from '../ListingDetailsContent.types';
import { useListingDetailsSharedStyles } from './useListingDetailsSharedStyles';

type SimilarCardStyles = {
  similarCard: ViewStyle;
  similarImage: ImageStyle;
  similarPrice: TextStyle;
  similarTitle: TextStyle;
  similarLocation: TextStyle;
};

const SimilarCard = memo(function SimilarCard({
  item,
  onPress,
  sx,
}: {
  item: SimilarListingModel;
  onPress: (id: string) => void;
  sx: SimilarCardStyles;
}) {
  return (
    <Pressable style={sx.similarCard} onPress={() => onPress(item.id)}>
      <AppImage
        source={{ uri: item.imageUri }}
        containerStyle={sx.similarImage}
        imageStyle={sx.similarImage}
        contentFit='cover'
      />
      <Typography variant='body' weight='bold' style={sx.similarPrice}>
        {item.priceText}
      </Typography>
      <Typography variant='body' weight='medium' numberOfLines={2} style={sx.similarTitle}>
        {item.title}
      </Typography>
      <Typography variant='caption' style={sx.similarLocation} numberOfLines={1}>
        {item.locationText}
      </Typography>
    </Pressable>
  );
});

type Props = {
  similarTitle: string;
  emptyMessage: string;
  similarItems: SimilarListingModel[];
  onPressSimilarItem: (id: string) => void;
};

export const ListingDetailsSimilarSection = memo(function ListingDetailsSimilarSection({
  similarTitle,
  emptyMessage,
  similarItems,
  onPressSimilarItem,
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
          marginTop: vs(10),
          paddingVertical: vs(14),
          paddingHorizontal: s(12),
          borderRadius: s(12),
          borderWidth: s(1),
          borderColor: theme.colors.listingDetailsBorderFaint,
          backgroundColor: theme.colors.listingDetailsSurface,
        },
        emptyStateText: {
          color: theme.colors.listingDetailsTextSecondary,
          fontSize: s(14),
          lineHeight: vs(18),
        },
        similarCard: {
          width: '48.6%',
          // backgroundColor: theme.colors.listingDetailsSurface,
          borderRadius: s(12),
          // borderWidth: s(1),
          // borderColor: theme.colors.listingDetailsBorderFaint,
          paddingBottom: vs(8),
          overflow: 'hidden',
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
    similarImage: styles.similarImage,
    similarPrice: styles.similarPrice,
    similarTitle: styles.similarTitle,
    similarLocation: styles.similarLocation,
  };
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
            <SimilarCard key={item.id} item={item} onPress={onPressSimilarItem} sx={cardSx} />
          ))}
        </View>
      )}
    </View>
  );
});
