import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { HomeSubcategoryCard } from '@/components/Molecules/HomeSubcategoryCard';
import type { HomeCategory } from '@/screens/Home/Home.types';
import { s } from '@/utils/scale';
import {
  getCardBg,
  splitPageIntoRows,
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
  const cardWidth = s(140);

  return (
    <View style={[styles.page]}>
      {rows.map((rowItems, rowIndex) => (
        <View
          key={`page-${pageIdx}-row-${rowIndex}`}
          style={[styles.row]}
        >
          {rowItems.map((cat) => (
            <HomeSubcategoryCard
              key={`page-${pageIdx}-row-${rowIndex}-${cat.id}`}
              id={cat.id}
              label={cat.label}
              image={cat.image}
              backgroundColor={getCardBg(cat.id, cat.label)}
              cardWidth={cardWidth}
              onPress={() => onPressCategory(cat)}
            />
          ))}
        </View>
      ))}
    </View>
  );
});

const styles = StyleSheet.create({
  page: {
    flexShrink: 0,
    paddingHorizontal: s(6),
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: s(10),
    marginBottom: s(8),
  },
  rowSingle: {
    justifyContent: 'center',
  },
});
