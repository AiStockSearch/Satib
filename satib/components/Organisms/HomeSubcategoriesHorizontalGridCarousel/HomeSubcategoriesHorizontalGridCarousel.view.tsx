import React, { memo } from 'react';
import type { NativeScrollEvent, NativeSyntheticEvent } from 'react-native';
import { ScrollView, StyleSheet, View } from 'react-native';

import { s } from '@/utils/scale';
import { HomeSubcategoriesCarouselDots } from '@/components/Molecules/HomeSubcategoriesCarouselDots';
import { HomeSubcategoriesCarouselPage } from '@/components/Molecules/HomeSubcategoriesCarouselPage';
import type { HomeCategory } from '@/screens/Home/Home.types';
import { withRuntimeSafeBlock } from '@/core/runtime';

export type HomeSubcategoriesHorizontalGridCarouselViewProps = {
  pages: HomeCategory[][];
  pageWidth: number;
  activePage: number;
  onPressCategory: (category: HomeCategory) => void;
  onMomentumScrollEnd: (e: NativeSyntheticEvent<NativeScrollEvent>) => void;
};

const HomeSubcategoriesHorizontalGridCarouselViewBase = memo(
  function HomeSubcategoriesHorizontalGridCarouselView({
    pages,
    pageWidth,
    activePage,
    onPressCategory,
    onMomentumScrollEnd,
  }: HomeSubcategoriesHorizontalGridCarouselViewProps) {
    return (
      <View style={styles.wrap} testID='home-subcategories-carousel'>
        <ScrollView
          testID='home-subcategories-carousel-pages'
          horizontal
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={onMomentumScrollEnd}
          contentContainerStyle={styles.pagesContent}
        >
          {pages.map((pageItems, pageIdx) => (
            <HomeSubcategoriesCarouselPage
              key={`page-${pageIdx}`}
              pageItems={pageItems}
              pageIdx={pageIdx}
              pageWidth={pageWidth}
              onPressCategory={onPressCategory}
            />
          ))}
        </ScrollView>
        <HomeSubcategoriesCarouselDots pagesCount={pages.length} activePage={activePage} />
      </View>
    );
  }
);

export const HomeSubcategoriesHorizontalGridCarouselView = withRuntimeSafeBlock(
  HomeSubcategoriesHorizontalGridCarouselViewBase,
  {
    blockName: 'HomeSubcategoriesHorizontalGridCarouselView',
  }
);

const styles = StyleSheet.create({
  wrap: {
    // marginTop вынесен наружу, чтобы Home мог анимировать схлопывание в 0
  },
  pagesContent: {
    paddingBottom: 2,
    paddingHorizontal: s(10),
  },
});
