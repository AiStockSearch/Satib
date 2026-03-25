import React, { memo } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';

import { HomeOfferCard } from '@/components/Molecules/HomeOfferCard';
import { HomeSectionHeader } from '@/components/Molecules/HomeSectionHeader';

import type { HomeSectionItem } from '@/screens/Home/Home.types';
import { AppHeader } from '@/wrapper/AppHeader';
import { s, vs } from '@/utils/scale';

export type HomeRecommendationsGridProps = {
  title: string;
  items: HomeSectionItem[];
  onPressItem: (item: HomeSectionItem) => void;
  /** Нужен для совместимости на других экранах. */
  titlePresentation?: 'appHeader' | 'sectionHeader';
};

export const HomeRecommendationsGrid = memo(function HomeRecommendationsGrid({
  title,
  items,
  onPressItem,
  titlePresentation = 'sectionHeader',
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
    marginTop: vs(18),
  },
  gridContent: {
    paddingBottom: vs(24),
    gap: vs(18),
  },
  columnWrapper: {
    justifyContent: 'space-between',
    paddingHorizontal: s(16),
  },
  tile: {
    width: s(166),
  },
});

