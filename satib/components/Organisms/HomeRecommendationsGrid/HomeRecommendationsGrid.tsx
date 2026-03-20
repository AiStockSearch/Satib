import React, { memo } from 'react';
import { FlatList, StyleSheet } from 'react-native';

import { Typography } from '@/components/Typography';
import { View } from '@/components/Themed';
import { HomeOfferCard } from '@/components/Molecules/HomeOfferCard';

import type { HomeSectionItem } from '@/screens/Home/Home.types';

export type HomeRecommendationsGridProps = {
  title: string;
  items: HomeSectionItem[];
  onPressItem: (item: HomeSectionItem) => void;
};

export const HomeRecommendationsGrid = memo(function HomeRecommendationsGrid({
  title,
  items,
  onPressItem,
}: HomeRecommendationsGridProps) {
  return (
    <View style={styles.wrap} testID='home-recommendations-grid'>
      <View style={styles.titleRow}>
        <Typography variant='t' weight='semibold'>
          {title}
        </Typography>
      </View>

      <FlatList
        testID='home-recommendations-grid-list'
        data={items}
        keyExtractor={(x) => x.id}
        numColumns={2}
        scrollEnabled={false}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.gridContent}
        columnWrapperStyle={styles.columnWrapper}
        renderItem={({ item }) => (
          <View style={styles.tile}>
            <HomeOfferCard item={item} onPress={() => onPressItem(item)} />
          </View>
        )}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: {
    marginTop: 10,
  },
  titleRow: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  gridContent: {
    paddingBottom: 26,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  tile: {
    width: '49%',
  },
});

