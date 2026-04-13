import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import type { HomeAccordionCardItem } from '@/components/Molecules/HomeAccordionCard/HomeAccordionCard';
import { HomeSectionHeader } from '@/components/Molecules/HomeSectionHeader';
import { HomeAccordionParallaxCarousel } from '@/components/Organisms/HomeAccordionParallaxCarousel/HomeAccordionParallaxCarousel';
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
  const hasContent = Boolean(title?.trim()) || items.length > 0 || Boolean(children);

  if (!hasContent) {
    return null;
  }

  const showTitle = Boolean(title?.trim()) && items.length > 0;
  const showCarousel = items.length > 0;

  return (
    <View style={styles.wrap} testID='home-accordion-block'>
      {showTitle ? <HomeSectionHeader title={title!.trim()} /> : null}
      {showCarousel ? <HomeAccordionParallaxCarousel items={items} onPressItem={onPressItem} /> : null}
      {children}
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: {
    marginTop: vs(30),
  },
});
