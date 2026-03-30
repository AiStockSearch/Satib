import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import type { HomeAccordionCardItem } from '@/components/Molecules/HomeAccordionCard/HomeAccordionCard';
import { HomeAccordionParallaxCarousel } from '@/components/Organisms/HomeAccordionParallaxCarousel';
import { vs } from '@/utils/scale';

export type HomeAccordionBlockProps = {
  title?: string;
  children?: React.ReactNode;
  items: HomeAccordionCardItem[];
  onPressItem: (item: HomeAccordionCardItem) => void;
};

export const HomeAccordionBlock = memo(function HomeAccordionBlock({
  title,
  children,
  items,
  onPressItem,
}: HomeAccordionBlockProps) {
  const showCarousel = items.length > 0;
  const hasContent = Boolean(title?.trim()) || showCarousel || Boolean(children);

  if (!hasContent) {
    return null;
  }

  const generateItems = () => {
    switch (items.length <= 5) {
      case true:
        return Array.from({ length: 5 }, (_v, repeatIndex) =>
          items.map((item) => ({
            ...item,
            id: `${item.id}-${repeatIndex + 1}`,
            image: item.image ? item.image : require('@/assets/images/downloadImage.png'),
          }))
        ).flat();
      default:
        return items;
    }
  };

  return (
    <View style={styles.wrap} testID='home-accordion-block'>
      {showCarousel ? <HomeAccordionParallaxCarousel items={generateItems()} onPressItem={onPressItem} /> : null}
      {children}
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: {
    marginTop: vs(30),
    backgroundColor: 'blue',
  },
});
