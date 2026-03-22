import React, { memo } from 'react';
import { Dimensions, FlatList, StyleSheet } from 'react-native';

import { Typography } from '@/components/Typography';
import { View } from '@/components/Themed';
import { HomeOfferCard } from '@/components/Molecules/HomeOfferCard';

import type { HomeSectionItem } from '@/screens/Home/Home.types';
import { s, vs } from '@/utils/scale';

export type HomeFeaturedHorizontalProps = {
  title?: string;
  items: HomeSectionItem[];
  onPressItem: (item: HomeSectionItem) => void;
};

export const HomeFeaturedHorizontal = memo(function HomeFeaturedHorizontal({
  title,
  items,
  onPressItem,
}: HomeFeaturedHorizontalProps) {
  return (
    <View style={styles.wrap} testID='home-featured-horizontal'>
      <View style={styles.titleRow}>
        <Typography variant='t' weight='semibold'>
          {title}
        </Typography>
      </View>

      <FlatList
        testID='home-featured-horizontal-list'
        data={items}
        keyExtractor={(x) => x.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.content}
        renderItem={({ item }) => (
          <View style={styles.cardWrap}>
            <HomeOfferCard item={item} variant='featured' onPress={() => onPressItem(item)} />
          </View>
        )}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: {
    marginTop: 12,
  },
  titleRow: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  content: {
  },
  cardWrap: {
    width: Dimensions.get('window').width,
    padding:s(10),
    height:vs(205),
  },
});

