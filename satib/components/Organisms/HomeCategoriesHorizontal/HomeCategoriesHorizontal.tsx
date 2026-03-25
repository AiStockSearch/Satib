import React, { memo, useMemo, useState } from 'react';
import { FlatList, StyleSheet, useWindowDimensions } from 'react-native';

import { View } from '@/components/Themed';
import { Typography } from '@/components/Typography';
import { HomeOfferCard } from '@/components/Molecules/HomeOfferCard';

import type { HomeCategory } from '@/screens/Home/Home.types';
import { vs } from '@/utils/scale';

export type HomeCategoriesHorizontalProps = {
  title?: string;
  categories: HomeCategory[];
  onPressOffer: (offer: HomeCategory['offer']) => void;
  /**
   * Фиксированная ширина разметки (Cosmos/Jest). На экранах приложения не передавать —
   * используется `useWindowDimensions()`.
   */
  testLayoutWidth?: number;
};

export const HomeCategoriesHorizontal = memo(function HomeCategoriesHorizontal({
  title,
  categories,
  onPressOffer,
  testLayoutWidth,
}: HomeCategoriesHorizontalProps) {
  const { width: windowWidth } = useWindowDimensions();
  const width = testLayoutWidth ?? windowWidth;
  const [activePage, setActivePage] = useState(0);

  const cardWidth = Math.max(140, Math.min(220, width * 0.55));
  const horizontalPadding = 16;
  const pageSize = Math.max(1, Math.floor((width - horizontalPadding * 2) / cardWidth));

  const pages = useMemo(() => {
    const out: HomeCategory[][] = [];
    for (let i = 0; i < categories.length; i += pageSize) out.push(categories.slice(i, i + pageSize));
    return out;
  }, [categories, pageSize]);

  return (
    <View style={styles.wrap} testID='home-categories-horizontal'>
      {title ? (
        <View style={styles.titleRow} lightColor='white' darkColor='hsla(0, 0%, 100%, 0.06)'>
          <Typography variant='t' weight='semibold'>
            {title}
          </Typography>
        </View>
      ) : null}

      <FlatList
        testID='home-categories-horizontal-pages'
        data={pages}
        keyExtractor={(_, idx) => `page-${idx}`}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) => {
          const x = e.nativeEvent.contentOffset.x;
          const next = Math.round(x / width);
          setActivePage(Math.max(0, Math.min(next, pages.length - 1)));
        }}
        renderItem={({ item: pageCategories }) => (
          <View style={{ width, paddingHorizontal: horizontalPadding }}>
            <View style={styles.row}>
              {pageCategories.map((cat) => (
                <View key={cat.id} style={[styles.cell, { width: cardWidth }]}>
                  <HomeOfferCard
                    item={cat.offer}
                    onPress={() => onPressOffer(cat.offer)}
                    variant='grid'
                  />
                </View>
              ))}
            </View>
          </View>
        )}
      />

      <View style={styles.dotsRow} pointerEvents='none' testID='home-categories-dots-row'>
        {pages.map((_, idx) => (
          <View
            key={idx}
            testID={`home-categories-page-dot-${idx}`}
            style={[styles.dot, idx === activePage ? styles.dotActive : null]}
          />
        ))}
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: {
    marginTop: vs(30),
  },
  titleRow: {
    marginHorizontal: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 14,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'flex-start',
  },
  cell: {
    marginRight: 0,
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
    width: 6,
    backgroundColor: 'hsla(0, 0%, 0%, 0.22)',
  },
  dotActive: {
    width: 18,
    backgroundColor: 'hsla(0, 0%, 0%, 0.55)',
  },
});

