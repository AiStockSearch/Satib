import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { s } from '@/utils/scale';

export type HomeSubcategoriesCarouselDotsProps = {
  pagesCount: number;
  activePage: number;
};

export const HomeSubcategoriesCarouselDots = memo(function HomeSubcategoriesCarouselDots({
  pagesCount,
  activePage,
}: HomeSubcategoriesCarouselDotsProps) {
  if (pagesCount <= 1) return null;

  return (
    <View style={styles.dotsRow} pointerEvents='none' testID='home-subcategories-carousel-dots'>
      {Array.from({ length: pagesCount }).map((_, idx) => {
        const isActive = idx === activePage;
        return (
          <View
            key={idx}
            testID={`home-subcategories-carousel-dot-${idx}`}
            style={[styles.dot, isActive ? styles.dotActive : styles.dotInactive]}
          />
        );
      })}
    </View>
  );
});

const styles = StyleSheet.create({
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: s(4),
    gap: s(8),
  },
  dot: {
    height: s(5),
    borderRadius: 999,
    backgroundColor: '#E4E4E4',
    width: s(5),
  },
  dotActive: {
    width: s(10),
    backgroundColor: '#45484B',
  },
  dotInactive: {},
});
