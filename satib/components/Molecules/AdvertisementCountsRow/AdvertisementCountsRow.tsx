import React, { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { SymbolView } from 'expo-symbols';

import { s, vs } from '@/utils/scale';

import type { AdvertisementCountsRowProps } from './AdvertisementCountsRow.types';

export const AdvertisementCountsRow = memo(function AdvertisementCountsRow({ counts }: AdvertisementCountsRowProps) {
  return (
    <View style={styles.countsRow}>
      <View style={styles.countCell}>
        <SymbolView name={'eye' as any} size={14} tintColor='hsla(0, 0%, 0%, 0.35)' />
        <Text style={styles.countText}>{counts.views}</Text>
      </View>
      <View style={styles.countCell}>
        <SymbolView name={'heart.fill' as any} size={14} tintColor='hsla(0, 0%, 0%, 0.35)' />
        <Text style={styles.countText}>{counts.likes}</Text>
      </View>
      <View style={styles.countCell}>
        <SymbolView name={'message' as any} size={14} tintColor='hsla(0, 0%, 0%, 0.35)' />
        <Text style={styles.countText}>{counts.messages}</Text>
      </View>
      <View style={styles.countCell}>
        <SymbolView name={'bubble.left.and.bubble.right' as any} size={14} tintColor='hsla(0, 0%, 0%, 0.35)' />
        <Text style={styles.countText}>{counts.comments}</Text>
      </View>
      <View style={styles.countCell}>
        <SymbolView name={'bookmark' as any} size={14} tintColor='hsla(0, 0%, 0%, 0.35)' />
        <Text style={styles.countText}>{counts.saves}</Text>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  countsRow: {
    marginTop: vs(12),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingRight: vs(26),
  },
  countCell: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(4),
    minWidth: s(30),
  },
  countText: {
    fontSize: vs(12),
    color: 'hsla(0, 0%, 0%, 0.45)',
  },
});

