import React, { memo } from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { useLingui } from '@lingui/react';

import { Typography } from '@/components/Typography';
import { View } from '@/components/Themed';
import { HomeOfferCard } from '@/components/Molecules/HomeOfferCard';
import { withRuntimeSafeBlock } from '@/core/runtime';

import { homeSectionRowKey, type HomeSectionItem } from '@/screens/Home/Home.types';

export type HomeOffersGridProps = {
  title: string;
  items: HomeSectionItem[];
  onPressItem: (item: HomeSectionItem) => void;
};

const HomeOffersGridBase = memo(function HomeOffersGrid({
  title,
  items,
  onPressItem,
}: HomeOffersGridProps) {
  const { i18n } = useLingui();

  return (
    <View style={styles.wrap} testID='home-offers-grid'>
      <View style={styles.titleRow}>
        <Typography variant='t' weight='semibold'>
          {title}
        </Typography>
      </View>

      <FlatList
        testID='home-offers-grid-list'
        data={items}
        extraData={i18n.locale}
        keyExtractor={(x) => homeSectionRowKey(x)}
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

export const HomeOffersGrid = withRuntimeSafeBlock(HomeOffersGridBase, {
  blockName: 'HomeOffersGrid',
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
    width: '48%',
  },
});

