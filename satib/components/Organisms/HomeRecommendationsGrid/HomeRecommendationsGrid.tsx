import React, { memo } from 'react';
import { FlatList, StyleSheet } from 'react-native';

import { View } from '@/components/Themed';
import { HomeOfferCard } from '@/components/Molecules/HomeOfferCard';
import { HomeSectionHeader } from '@/components/Molecules/HomeSectionHeader';

import type { HomeSectionItem } from '@/screens/Home/Home.types';
import { AppHeader } from '@/wrapper/AppHeader';

export type HomeRecommendationsGridProps = {
  title: string;
  items: HomeSectionItem[];
  onPressItem: (item: HomeSectionItem) => void;
  /** `appHeader` — как на главной; `sectionHeader` — без второго AppHeader (вложенные экраны). */
  titlePresentation?: 'appHeader' | 'sectionHeader';
};

export const HomeRecommendationsGrid = memo(function HomeRecommendationsGrid({
  title,
  items,
  onPressItem,
  titlePresentation = 'appHeader',
}: HomeRecommendationsGridProps) {
  const showTitle = title.length > 0;

  return (
    <View style={styles.wrap} testID='home-recommendations-grid'>
      {showTitle && titlePresentation === 'appHeader' ? <AppHeader title={title} withoutInsets /> : null}
      {showTitle && titlePresentation === 'sectionHeader' ? <HomeSectionHeader title={title} /> : null}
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

