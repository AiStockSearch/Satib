import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { HomeSubcategoryCard } from '@/components/Molecules/HomeSubcategoryCard';
import type { HomeCategory } from '@/screens/Home/Home.types';
import { s } from '@/utils/scale';
import {
  getCardBg,
  splitPageIntoRows,
  SUBCATEGORIES_CARD_WIDTH,
  SUBCATEGORIES_GRID_COLS,
} from '@/components/Organisms/HomeSubcategoriesHorizontalGridCarousel/HomeSubcategoriesHorizontalGridCarousel.utils';

export type HomeSubcategoriesCarouselPageProps = {
  pageItems: HomeCategory[];
  pageIdx: number;
  pageWidth: number;
  onPressCategory: (category: HomeCategory) => void;
};

export const HomeSubcategoriesCarouselPage = memo(function HomeSubcategoriesCarouselPage({
  pageItems,
  pageIdx,
  pageWidth,
  onPressCategory,
}: HomeSubcategoriesCarouselPageProps) {
  const [row0, row1] = splitPageIntoRows(pageItems);
  const rows: HomeCategory[][] = [row0, row1];

  return (
    <View style={[styles.page, { width: pageWidth }]}>
      {rows.map((rowItems, rowIndex) => (
        <View key={`page-${pageIdx}-row-${rowIndex}`} style={styles.row}>
          {rowItems.map((cat) => (
            <HomeSubcategoryCard
              key={`page-${pageIdx}-row-${rowIndex}-${cat.id}`}
              id={cat.id}
              label={cat.label}
              image={cat.image}
              backgroundColor={cat.tileBackgroundColor ?? getCardBg(cat.id)}
              cardWidth={SUBCATEGORIES_CARD_WIDTH}
              onPress={() => onPressCategory(cat)}
            />
          ))}
          {rowItems.length < SUBCATEGORIES_GRID_COLS
            ? Array.from({ length: SUBCATEGORIES_GRID_COLS - rowItems.length }).map((_, i) => (
              <View key={`page-${pageIdx}-row-${rowIndex}-empty-${i}`} style={styles.emptyCell} />
            ))
            : null}
        </View>
      ))}
    </View>
  );
});

const styles = StyleSheet.create({
  page: {
    flexShrink: 0,
    paddingHorizontal: s(16),
  },
  row: {
    flexDirection: 'row',
    gap: s(8),
    marginBottom: s(8),
  },
  emptyCell: {
    width: SUBCATEGORIES_CARD_WIDTH,
  },
});
