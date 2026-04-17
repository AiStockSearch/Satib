import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { s } from '@/utils/scale';

export type HomeSubcategoriesCarouselDotsProps = {
  pagesCount: number;
  activePage: number;
  /** База для testID, чтобы переиспользовать на других каруселях. */
  testIdPrefix?: string;
};

export const HomeSubcategoriesCarouselDots = memo(function HomeSubcategoriesCarouselDots({
  pagesCount,
  activePage,
  testIdPrefix = 'home-subcategories-carousel',
}: HomeSubcategoriesCarouselDotsProps) {
  if (pagesCount <= 1) return null;

  const MAX_VISIBLE = 9;
  const clampedActive = Math.max(0, Math.min(activePage, Math.max(0, pagesCount - 1)));
  const half = Math.floor(MAX_VISIBLE / 2);
  const start = Math.max(0, Math.min(clampedActive - half, Math.max(0, pagesCount - MAX_VISIBLE)));
  const end = Math.min(pagesCount - 1, start + MAX_VISIBLE - 1);

  const showLeftEdge = start > 0;
  const showRightEdge = end < pagesCount - 1;

  const leftEdgeIndex = showLeftEdge ? 0 : null;
  const rightEdgeIndex = showRightEdge ? pagesCount - 1 : null;

  return (
    <View style={styles.dotsRow} pointerEvents='none' testID={`${testIdPrefix}-dots`}>
      {leftEdgeIndex != null ? (
        <View
          testID={`${testIdPrefix}-dot-${leftEdgeIndex}`}
          style={[styles.dot, styles.dotEdge]}
        />
      ) : null}
      {showLeftEdge ? <View style={[styles.dot, styles.dotEllipsis]} /> : null}

      {Array.from({ length: (end - start + 1) / 2 }).map((_, offset) => {
        const idx = start + offset;
        const isActive = idx === clampedActive;
        const distance = Math.abs(idx - clampedActive);
        const isNearEdge = distance >= half - 1;
        return (
          <View
            key={idx}
            testID={`${testIdPrefix}-dot-${idx}`}
            style={[
              styles.dot,
              isActive ? styles.dotActive : styles.dotInactive,
              !isActive && isNearEdge ? styles.dotFaded : undefined,
            ]}
          />
        );
      })}

      {showRightEdge ? <View style={[styles.dot, styles.dotEllipsis]} /> : null}
      {rightEdgeIndex != null ? (
        <View
          testID={`${testIdPrefix}-dot-${rightEdgeIndex}`}
          style={[styles.dot, styles.dotEdge]}
        />
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    // marginTop: s(4),
    gap: s(4),
    alignItems: 'center',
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
  dotFaded: {
    opacity: 0.45,
  },
  dotEllipsis: {
    width: s(3),
    height: s(3),
    backgroundColor: '#D0D0D0',
  },
  dotEdge: {
    opacity: 0.7,
  },
});
