import React, { memo } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { s, vs } from '@/utils/scale';

import type { SimilarListingModel } from '../ListingDetailsContent.types';
import { listingDetailsSharedStyles } from './ListingDetailsShared.styles';

function SimilarCard({
  item,
  onPress,
}: {
  item: SimilarListingModel;
  onPress: (id: string) => void;
}) {
  return (
    <Pressable style={styles.similarCard} onPress={() => onPress(item.id)}>
      <Image source={{ uri: item.imageUri }} style={styles.similarImage} resizeMode='cover' />
      <Typography variant='body' weight='bold' style={styles.similarPrice}>
        {item.priceText}
      </Typography>
      <Typography variant='body' weight='medium' numberOfLines={2} style={styles.similarTitle}>
        {item.title}
      </Typography>
      <Typography variant='caption' style={styles.similarLocation} numberOfLines={1}>
        {item.locationText}
      </Typography>
    </Pressable>
  );
}

type Props = {
  similarTitle: string;
  similarItems: SimilarListingModel[];
  onPressSimilarItem: (id: string) => void;
};

export const ListingDetailsSimilarSection = memo(function ListingDetailsSimilarSection({
  similarTitle,
  similarItems,
  onPressSimilarItem,
}: Props) {
  return (
    <View style={listingDetailsSharedStyles.section}>
      <Typography variant='title' weight='bold'>{similarTitle}</Typography>
      <View style={styles.similarGrid}>
        {similarItems.map((item) => (
          <SimilarCard key={item.id} item={item} onPress={onPressSimilarItem} />
        ))}
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  similarGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginTop: vs(10), gap: s(8) },
  similarCard: {
    width: '48.5%',
    backgroundColor: '#fff',
    borderRadius: s(12),
    borderWidth: s(1),
    borderColor: 'rgba(0,0,0,0.08)',
    paddingBottom: vs(8),
    overflow: 'hidden',
  },
  similarImage: { width: '100%', height: vs(128), backgroundColor: 'rgba(0,0,0,0.08)' },
  similarPrice: { marginTop: vs(8), marginHorizontal: s(8), fontSize: 16 },
  similarTitle: { marginTop: vs(4), marginHorizontal: s(8), fontSize: 14 },
  similarLocation: { marginTop: vs(4), marginHorizontal: s(8), color: 'rgba(0,0,0,0.45)', fontSize: 12 },
});
