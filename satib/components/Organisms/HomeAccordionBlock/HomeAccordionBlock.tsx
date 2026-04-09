import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import type { HomeAccordionCardItem } from '@/components/Molecules/HomeAccordionCard/HomeAccordionCard';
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
  void onPressItem;

  return (
    <View style={styles.wrap} testID='home-accordion-block'>
      {/* Carousel block disabled */}
      {children}
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: {
    marginTop: vs(30),
  },
});
