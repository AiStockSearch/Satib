import React, { memo } from 'react';
import { FlatList, Image, StyleSheet, View } from 'react-native';

import { s, vs } from '@/utils/scale';

import type { ListingImageModel } from '../ListingDetailsContent.types';

type Props = {
  images: ListingImageModel[];
  activeImageIndex: number;
  onActiveImageChange: (index: number) => void;
};

export const ListingDetailsHeroSection = memo(function ListingDetailsHeroSection({
  images,
  activeImageIndex,
  onActiveImageChange,
}: Props) {
  return (
    <>
      <FlatList
        horizontal
        pagingEnabled
        data={images}
        keyExtractor={(x) => x.id}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => <Image source={{ uri: item.uri }} style={styles.heroImage} resizeMode='cover' />}
        onMomentumScrollEnd={(event) => {
          const width = event.nativeEvent.layoutMeasurement.width;
          const offset = event.nativeEvent.contentOffset.x;
          const nextIndex = Math.round(offset / Math.max(width, 1));
          onActiveImageChange(nextIndex);
        }}
      />
      <View style={styles.dotsRow}>
        {images.map((item, index) => (
          <View key={item.id} style={[styles.dot, index === activeImageIndex ? styles.dotActive : undefined]} />
        ))}
      </View>
    </>
  );
});

const styles = StyleSheet.create({
  heroImage: {
    width: s(358),
    height: vs(284),
    borderRadius: s(16),
    marginHorizontal: s(8),
    marginTop: vs(8),
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: s(6),
    marginTop: vs(8),
  },
  dot: {
    width: s(8),
    height: s(8),
    borderRadius: s(4),
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  dotActive: {
    backgroundColor: 'rgba(0,0,0,0.65)',
  },
});
