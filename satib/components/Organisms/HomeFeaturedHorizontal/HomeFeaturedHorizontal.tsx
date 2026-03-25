import React, { memo } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { HomeOfferCardFeatured } from '@/components/Molecules/HomeOfferCard/HomeOfferCardFeatured';
import type { HomeSectionItem } from '@/screens/Home/Home.types';
import { s, vs } from '@/utils/scale';

export type HomeFeaturedHorizontalProps = {
  items: HomeSectionItem[];
  onPressItem: (item: HomeSectionItem) => void;
};

export const HomeFeaturedHorizontal = memo(function HomeFeaturedHorizontal({
  items,
  onPressItem,
}: HomeFeaturedHorizontalProps) {
  return (
    <View style={styles.wrap} testID='home-featured-horizontal'>
      <FlatList
        testID='home-featured-horizontal-list'
        data={items}
        pagingEnabled
        keyExtractor={(x) => x.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          <HomeOfferCardFeatured
            item={item}
            onPress={() => onPressItem(item)}
            testID={`home-offer-card-${item.id}`} 
            ctaLabel={'Подать заявку'}
          />
        )}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: {
    marginTop: vs(40),
  },
  separator: {
    width: s(11),
  },
});

