import React, { memo, useCallback, useMemo, useState } from 'react';
import type { NativeScrollEvent, NativeSyntheticEvent } from 'react-native';
import { FlatList, StyleSheet, View } from 'react-native';
import { useLingui } from '@lingui/react';
import { HomeOfferCardFeatured } from '@/components/Molecules/HomeOfferCard/HomeOfferCardFeatured';
import { HomeSubcategoriesCarouselDots } from '@/components/Molecules/HomeSubcategoriesCarouselDots';
import { homeSectionRowKey, type HomeSectionItem } from '@/screens/Home/Home.types';
import { withRuntimeSafeBlock } from '@/core/runtime';
import { s, vs } from '@/utils/scale';

export type HomeFeaturedHorizontalProps = {
  items: HomeSectionItem[];
  onPressItem: ((item: HomeSectionItem) => void) | null;
};

const HomeFeaturedHorizontalBase = memo(function HomeFeaturedHorizontal({
  items,
  onPressItem,
}: HomeFeaturedHorizontalProps) {
  const { i18n } = useLingui();
  const [activePage, setActivePage] = useState(0);

  const onMomentumScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const x = e.nativeEvent.contentOffset.x;
    const pageWidth = Math.max(1, e.nativeEvent.layoutMeasurement.width);
    const next = Math.round(x / pageWidth);
    setActivePage(Math.max(0, Math.min(next, Math.max(0, items.length - 1))));
  };

  const dots = useMemo(
    () => (
      <HomeSubcategoriesCarouselDots
        pagesCount={items.length}
        activePage={activePage}
        testIdPrefix='home-featured-carousel'
      />
    ),
    [activePage, items.length]
  );

  const handleItemPress = useCallback(
    (item: HomeSectionItem) => () => {
      onPressItem?.(item);
    },
    [onPressItem],
  );

  return (
    <View style={styles.wrap} testID='home-featured-horizontal'>
      <FlatList
        testID='home-featured-horizontal-list'
        data={items}
        extraData={i18n.locale}
        pagingEnabled
        bounces={false}
        keyExtractor={(x) => homeSectionRowKey(x)}
        horizontal
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={onMomentumScrollEnd}
        renderItem={({ item }) => (
          <HomeOfferCardFeatured
            item={item}
            onPress={handleItemPress(item)}
            testID={`home-offer-card-${homeSectionRowKey(item)}`}
            chipLabel={item.badge?.trim() ? item.badge : 'Для бизнеса'}
            ctaLabel={'Подать заявку'}
          />
        )}
      />
      {dots}
    </View>
  );
});

export const HomeFeaturedHorizontal = withRuntimeSafeBlock(HomeFeaturedHorizontalBase, {
  blockName: 'HomeFeaturedHorizontal',
});

const styles = StyleSheet.create({
  wrap: {
    marginTop: vs(40),
  },
  separator: {
    width: s(11),
  },
});

