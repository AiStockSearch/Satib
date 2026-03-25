import React, { memo, useMemo, useState } from 'react';
import type { NativeScrollEvent, NativeSyntheticEvent } from 'react-native';
import { Dimensions, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';

import { HomeSubcategoryCard } from '@/components/Molecules/HomeSubcategoryCard';
import { View as ThemedView } from '@/components/Themed';

import type { HomeCategory } from '@/screens/Home/Home.types';
import { s } from '@/utils/scale';

const COLS = 3;
const ROWS = 2;
const ITEMS_PER_PAGE = COLS * ROWS;

export type HomeSubcategoriesHorizontalGridCarouselProps = {
  title?: string;
  categories: HomeCategory[];
  onPressCategory: (category: HomeCategory) => void;
  /** Фиксированная ширина (Cosmos/Jest); на экранах не задавать. */
  testLayoutWidth?: number;
};

function chunk<T>(arr: T[], size: number): T[][] {
  const pages: T[][] = [];
  for (let i = 0; i < arr.length; i += size) pages.push(arr.slice(i, i + size));
  return pages;
}

/** Две строки: чётные индексы страницы → первый ряд, нечётные → второй. */
function splitPageIntoRows(page: HomeCategory[]): [HomeCategory[], HomeCategory[]] {
  const even = page.filter((_, index) => index % 2 === 0);
  const odd = page.filter((_, index) => index % 2 !== 0);
  return [even, odd];
}

export const HomeSubcategoriesHorizontalGridCarousel = memo(function HomeSubcategoriesHorizontalGridCarousel({
  categories,
  onPressCategory,
  testLayoutWidth,
}: HomeSubcategoriesHorizontalGridCarouselProps) {
  const { width: windowWidth } = useWindowDimensions();
  const [activePage, setActivePage] = useState(0);

  const pages = useMemo(() => chunk(categories, ITEMS_PER_PAGE), [categories]);

  const cardWidth = 175;
  const pageWidth = testLayoutWidth ?? windowWidth;

  const onMomentumScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const x = e.nativeEvent.contentOffset.x;
    const next = Math.round(x / Math.max(1, pageWidth));
    setActivePage(Math.max(0, Math.min(next, Math.max(0, pages.length - 1))));
  };

  return (
    <ThemedView style={[styles.wrap, { width: pageWidth }]} testID='home-subcategories-carousel'>
      <ScrollView
        testID='home-subcategories-carousel-pages'
        horizontal
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={onMomentumScrollEnd}
        contentContainerStyle={[styles.pagesContent, { paddingHorizontal: s(10) }]}
      >
        {pages.map((pageItems, pageIdx) => {
          const [row0, row1] = splitPageIntoRows(pageItems);
          const rows: HomeCategory[][] = [row0, row1];

          return (
            <View key={`page-${pageIdx}`} style={[styles.page, { width: pageWidth }]}>
              {rows.map((rowItems, rowIndex) => (
                <View
                  key={`page-${pageIdx}-row-${rowIndex}`}
                  style={styles.row}
                >
                  {rowItems.map((cat) => (
                    <HomeSubcategoryCard
                      key={`page-${pageIdx}-row-${rowIndex}-${cat.id}`}
                      id={cat.id}
                      label={cat.label}
                      image={cat.image}
                      backgroundColor={getCardBg(cat.id)}
                      cardWidth={cardWidth}
                      onPress={() => onPressCategory(cat)}
                    />
                  ))}
                  {rowItems.length < COLS
                    ? Array.from({ length: COLS - rowItems.length }).map((_, i) => (
                      <View key={`page-${pageIdx}-row-${rowIndex}-empty-${i}`} style={{ width: cardWidth }} />
                    ))
                    : null}
                </View>
              ))}
            </View>
          );
        })}
      </ScrollView>

      {pages.length > 1 ? (
        <View style={styles.dotsRow} pointerEvents='none' testID='home-subcategories-carousel-dots'>
          {pages.map((_, idx) => {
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
      ) : null}
    </ThemedView>
  );
});

const cardBgPoolRgb = [
  'rgb(233,247,238)',
  'rgb(234,241,255)',
  'rgb(255,240,230)',
  'rgb(233,243,248)',
  'rgb(240,232,255)',
  'rgb(253,239,243)',
];

function getCardBg(id: string) {
  let hash = 0;
  for (let i = 0; i < id.length; i += 1) hash = (hash + id.charCodeAt(i) * 17) % cardBgPoolRgb.length;
  return cardBgPoolRgb[hash] ?? cardBgPoolRgb[0];
}

const styles = StyleSheet.create({
  wrap: {
    marginTop: 14,
    marginBottom: s(20),
  },
  page: {
    flexShrink: 0,
  },
  row: {
    flexDirection: 'row',
    flex: 1,
  },
  pagesContent: {
    flexGrow: 1,
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 6,
    gap: 6,
  },
  dot: {
    height: 6,
    borderRadius: 999,
    backgroundColor: 'hsla(0, 0%, 0%, 0.22)',
    width: 6,
  },
  dotActive: {
    width: 18,
    backgroundColor: 'hsla(0, 0%, 0%, 0.55)',
  },
  dotInactive: {},
});
