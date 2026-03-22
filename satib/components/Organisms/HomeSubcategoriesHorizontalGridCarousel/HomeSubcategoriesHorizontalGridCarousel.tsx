import React, { memo, useMemo, useState } from 'react';
import type { NativeScrollEvent, NativeSyntheticEvent } from 'react-native';
import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';

import { HomeSubcategoryCard } from '@/components/Molecules/HomeSubcategoryCard';
import { View as ThemedView } from '@/components/Themed';

import type { HomeCategory, HomeSectionItem } from '@/screens/Home/Home.types';
import { s } from '@/utils/scale';

const COLS = 3;
const ROWS = 2;
const ITEMS_PER_PAGE = COLS * ROWS;

export type HomeSubcategoriesHorizontalGridCarouselProps = {
  title?: string;
  categories: HomeCategory[];
  onPressOffer: (offer: HomeSectionItem) => void;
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
  onPressOffer,
  testLayoutWidth,
}: HomeSubcategoriesHorizontalGridCarouselProps) {
  const { width: windowWidth } = useWindowDimensions();
  const layoutWidth = testLayoutWidth ?? windowWidth;
  const [activePage, setActivePage] = useState(0);

  const pages = useMemo(() => chunk(categories, ITEMS_PER_PAGE), [categories]);

  const cardWidth = 175;

  const onMomentumScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const x = e.nativeEvent.contentOffset.x;
    const next = Math.round(x / layoutWidth);
    setActivePage(Math.max(0, Math.min(next, Math.max(0, pages.length - 1))));
  };

  return (
    <ThemedView style={styles.wrap} testID='home-subcategories-carousel'>
      <ScrollView
        testID='home-subcategories-carousel-pages'
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={onMomentumScrollEnd}
        contentContainerStyle={{
          paddingHorizontal:s(10),
          flexGrow:1,
        }}
      >
        {pages.map((pageItems, pageIdx) => {
          const [row0, row1] = splitPageIntoRows(pageItems);
          const rows: HomeCategory[][] = [row0, row1];

          return (
            <View key={`page-${pageIdx}`} style={[styles.page, { width: layoutWidth }]}>
              {rows.map((rowItems, rowIndex) => (
                <View
                  key={`page-${pageIdx}-row-${rowIndex}`}
                  style={[
                    styles.row,
                  ]}
                >
                  {rowItems.map((cat) => (
                    <HomeSubcategoryCard
                      key={`page-${pageIdx}-row-${rowIndex}-${cat.id}`}
                      id={cat.id}
                      label={cat.label}
                      image={cat.image}
                      backgroundColor={getCardBg(cat.id)}
                      cardWidth={cardWidth}
                      onPress={() => onPressOffer(cat.offer)}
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

const cardBgPool = ['#E9F7EE', '#EAF1FF', '#FFF0E6', '#E9F3F8', '#F0E8FF', '#FDEFF3'];

function getCardBg(id: string) {
  let hash = 0;
  for (let i = 0; i < id.length; i += 1) hash = (hash + id.charCodeAt(i) * 17) % cardBgPool.length;
  return cardBgPool[hash] ?? cardBgPool[0];
}

const styles = StyleSheet.create({
  wrap: {
    marginTop: 14,
    marginBottom:s(20)
  },
  page: {
    flexShrink: 0,
  },
  row: {
    flexDirection: 'row',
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
    backgroundColor: 'rgba(0,0,0,0.22)',
    width: 6,
  },
  dotActive: {
    width: 18,
    backgroundColor: 'rgba(0,0,0,0.55)',
  },
  dotInactive: {},
});
