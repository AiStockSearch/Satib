import React, { memo, useMemo, useState } from 'react';
import type { NativeScrollEvent, NativeSyntheticEvent } from 'react-native';
import { useWindowDimensions } from 'react-native';

import type { HomeCategory } from '@/screens/Home/Home.types';
import { uiLogInfo } from '@/core/logger/uiLog';

import { chunk, SUBCATEGORIES_ITEMS_PER_PAGE } from './HomeSubcategoriesHorizontalGridCarousel.utils';
import { HomeSubcategoriesHorizontalGridCarouselView } from './HomeSubcategoriesHorizontalGridCarousel.view';

export type HomeSubcategoriesHorizontalGridCarouselProps = {
  title?: string;
  categories: HomeCategory[];
  onPressCategory: (category: HomeCategory) => void;
  /** Фиксированная ширина (Cosmos/Jest); на экранах не задавать. */
  testLayoutWidth?: number;
};

export const HomeSubcategoriesHorizontalGridCarousel = memo(function HomeSubcategoriesHorizontalGridCarousel({
  categories,
  onPressCategory,
  testLayoutWidth,
}: HomeSubcategoriesHorizontalGridCarouselProps) {
  const { width: windowWidth } = useWindowDimensions();
  const [activePage, setActivePage] = useState(0);

  const pages = useMemo(() => chunk(categories, SUBCATEGORIES_ITEMS_PER_PAGE), [categories]);
  const pageWidth = testLayoutWidth ?? windowWidth;

  const onMomentumScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const x = e.nativeEvent.contentOffset.x;
    const next = Math.round(x / Math.max(1, pageWidth));
    const clamped = Math.max(0, Math.min(next, Math.max(0, pages.length - 1)));
    if (clamped !== activePage) {
      uiLogInfo('home.subcategories.action', {
        action: 'scroll_page',
        fromPage: activePage,
        toPage: clamped,
        pagesCount: pages.length,
      });
    }
    setActivePage(clamped);
  };

  return (
    <HomeSubcategoriesHorizontalGridCarouselView
      pages={pages}
      pageWidth={pageWidth}
      activePage={activePage}
      onPressCategory={onPressCategory}
      onMomentumScrollEnd={onMomentumScrollEnd}
    />
  );
});
