import { useLingui } from '@lingui/react';
import React, { memo, useState } from 'react';
import { FlatList, StyleSheet, useWindowDimensions } from 'react-native';

import { Typography } from '@/components/Typography';
import { View } from '@/components/Themed';
import { HomeOfferCard } from '@/components/Molecules/HomeOfferCard';

import type { HomeSectionItem } from '@/screens/Home/Home.types';

export type HomeHeroCarouselProps = {
  title?: string;
  items: HomeSectionItem[];
  onPressItem: (item: HomeSectionItem) => void;
  /** Фиксированная ширина страницы (Cosmos/Jest); на экранах не задавать. */
  testLayoutWidth?: number;
};

export const HomeHeroCarousel = memo(function HomeHeroCarousel({
  title,
  items,
  onPressItem,
  testLayoutWidth,
}: HomeHeroCarouselProps) {
  const { i18n } = useLingui();
  const { width: windowWidth } = useWindowDimensions();
  const width = testLayoutWidth ?? windowWidth;
  const [activeIndex, setActiveIndex] = useState(0);

  const pageStyle = { width };

  return (
    <View style={styles.wrap} testID='home-hero-carousel'>
      {title ? (
        <View style={styles.titleRow} lightColor='white' darkColor='hsla(0, 0%, 100%, 0.06)'>
          <Typography variant='t' weight='semibold'>
            {title}
          </Typography>
        </View>
      ) : null}

      <FlatList
        testID='home-hero-carousel-list'
        data={items}
        extraData={i18n.locale}
        keyExtractor={(x) => x.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) => {
          const x = e.nativeEvent.contentOffset.x;
          const next = Math.round(x / width);
          setActiveIndex(Math.max(0, Math.min(next, items.length - 1)));
        }}
        renderItem={({ item }) => (
          <View style={[styles.page, pageStyle]}>
            <HomeOfferCard item={item} variant='featured' chipLabel='Для бизнеса' ctaLabel='Подать заявку' onPress={() => onPressItem(item)} />
          </View>
        )}
      />

      <View style={styles.dotsRow} pointerEvents='none' testID='home-hero-carousel-dots'>
        {items.map((it, idx) => (
          <View
            key={it.id}
            testID={`home-hero-carousel-dot-${idx}`}
            style={[styles.dot, idx === activeIndex ? styles.dotActive : null]}
          />
        ))}
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: {
    marginTop: 12,
  },
  titleRow: {
    marginHorizontal: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 14,
  },
  page: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    marginTop: 8,
  },
  dot: {
    height: 6,
    width: 6,
    borderRadius: 999,
    backgroundColor: 'hsla(0, 0%, 0%, 0.22)',
  },
  dotActive: {
    width: 18,
    backgroundColor: 'hsla(0, 0%, 0%, 0.55)',
  },
});

