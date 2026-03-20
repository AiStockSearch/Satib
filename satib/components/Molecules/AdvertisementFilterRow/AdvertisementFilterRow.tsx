import React, { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { SymbolView } from 'expo-symbols';

import { s } from '@/utils/scale';

import type { AdvertisementFilterRowProps } from './AdvertisementFilterRow.types';

export const AdvertisementFilterRow = memo(function AdvertisementFilterRow({
  filterLabel,
  onPressFilter,
  onPressSearch,
}: AdvertisementFilterRowProps) {
  return (
    <View style={styles.filterRow} testID='advertisement-filter'>
      <Pressable
        accessibilityRole='button'
        onPress={onPressFilter}
        style={styles.filterLeft}
        testID='advertisement-filter-left'
      >
        <Text style={styles.filterText}>{filterLabel}</Text>
        <SymbolView
          name={{ ios: 'chevron.down', android: 'chevron_down', web: 'chevron_down' }}
          size={16}
          tintColor='rgba(0,0,0,0.45)'
        />
      </Pressable>

      <Pressable accessibilityRole='button' testID='advertisement-search' onPress={onPressSearch} style={styles.searchButton}>
        <SymbolView name='magnifyingglass' size={18} tintColor='rgba(0,0,0,0.45)' />
      </Pressable>
    </View>
  );
});

const styles = StyleSheet.create({
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: s(16),
    marginTop: 6,
    marginBottom: 12,
  },
  filterLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  filterText: {
    fontSize: 14,
    fontWeight: '500',
    color: 'rgba(0,0,0,0.9)',
  },
  searchButton: {
    width: s(44),
    height: s(44),
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.08)',
  },
});

