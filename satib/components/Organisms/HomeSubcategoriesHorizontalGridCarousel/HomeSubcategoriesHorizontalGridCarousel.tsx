import React, { memo, useMemo, useState } from 'react';
import { FlatList, Image, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { View as ThemedView } from '@/components/Themed';

import type { HomeCategory, HomeSectionItem } from '@/screens/Home/Home.types';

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

export const HomeSubcategoriesHorizontalGridCarousel = memo(function HomeSubcategoriesHorizontalGridCarousel({
  categories,
  onPressOffer,
  testLayoutWidth,
}: HomeSubcategoriesHorizontalGridCarouselProps) {
  const { width: windowWidth } = useWindowDimensions();
  const width = testLayoutWidth ?? windowWidth;
  const [activePage, setActivePage] = useState(0);
  const cols = 3;
  const rows = 2;
  const itemsPerPage = cols * rows;

  const pages = useMemo(() => chunk(categories, itemsPerPage), [categories]);
  const cardGap = 12;
  const horizontalPadding = 16;
  const cardWidth = (width - horizontalPadding * 2 - cardGap * (cols - 1)) / cols;

  const onMomentumScrollEnd = (e: any) => {
    const x = e.nativeEvent.contentOffset.x as number;
    const next = Math.round(x / width);
    setActivePage(Math.max(0, Math.min(next, pages.length - 1)));
  };

  return (
    <ThemedView style={styles.wrap} testID='home-subcategories-carousel'>
      <FlatList
        testID='home-subcategories-carousel-pages'
        data={pages}
        keyExtractor={(_, idx) => `page-${idx}`}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={onMomentumScrollEnd}
        renderItem={({ item: pageItems }) => (
          <View style={{ width }}>
            {[0, 1].map((rowIndex) => {
              const rowItems = pageItems.slice(rowIndex * cols, rowIndex * cols + cols);
              return (
                <View key={rowIndex} style={styles.row}>
                  {rowItems.map((cat) => (
                    <Pressable
                      key={cat.id}
                      accessibilityRole='button'
                      testID={`home-subcategory-${cat.id}`}
                      onPress={() => onPressOffer(cat.offer)}
                      style={({ pressed }) => [styles.card, { width: cardWidth, opacity: pressed ? 0.9 : 1 }]}
                    >
                      <View style={[styles.cardInner, { backgroundColor: getCardBg(cat.id) }]}>
                        <Typography variant='span' weight='semibold' style={styles.cardLabel} numberOfLines={1}>
                          {cat.label}
                        </Typography>
                        {cat.image ? (
                          <Image source={cat.image} style={styles.cardImage} resizeMode='contain' />
                        ) : null}
                      </View>
                    </Pressable>
                  ))}

                  {rowItems.length < cols
                    ? Array.from({ length: cols - rowItems.length }).map((_, i) => (
                        <View key={`empty-${rowIndex}-${i}`} style={{ width: cardWidth }} />
                      ))
                    : null}
                </View>
              );
            })}
          </View>
        )}
      />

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
  },
  row: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 12,
    gap: 12,
  },
  card: {
    borderRadius: 14,
    overflow: 'hidden',
  },
  cardInner: {
    flex: 1,
    minHeight: 140,
    paddingHorizontal: 14,
    paddingTop: 18,
    alignItems: 'center',
  },
  cardLabel: {
    textAlign: 'center',
    marginBottom: 12,
  },
  cardImage: {
    width: '100%',
    height: 64,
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

