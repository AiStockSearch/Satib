import React, { memo } from 'react';
import { StyleSheet, View as RNView } from 'react-native';

import type { HomeSectionItem } from '@/screens/Home/Home.types';

import { HomeOfferCard } from '@/components/Molecules/HomeOfferCard';

export type HomeOfferRowProps = {
  left?: HomeSectionItem | null;
  right?: HomeSectionItem | null;
  onPressItem: (item: HomeSectionItem) => void;
};

export const HomeOfferRow = memo(function HomeOfferRow({ left, right, onPressItem }: HomeOfferRowProps) {
  if (!left && !right) return null;

  return (
    <RNView style={styles.row} testID='home-offer-row'>
      <RNView style={styles.cell}>{left ? <HomeOfferCard item={left} onPress={() => onPressItem(left)} /> : null}</RNView>
      <RNView style={styles.cell}>{right ? <HomeOfferCard item={right} onPress={() => onPressItem(right)} /> : null}</RNView>
    </RNView>
  );
});

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    gap: 12,
  },
  cell: {
    flex: 1,
  },
});

