import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { SymbolView } from 'expo-symbols';

import { SortSelectWithSearch } from '@/components/Molecules/SortSelectWithSearch';
import { s, vs } from '@/utils/scale';

import type { AdvertisementScreenFilterBarProps } from './AdvertisementScreenFilterBar.types';

export const AdvertisementScreenFilterBar = memo(function AdvertisementScreenFilterBar({
  filterLabel,
  filterDescription,
  sortOptions,
  selectedSortId,
  onSelectSorting,
  onPressSearch,
}: AdvertisementScreenFilterBarProps) {
  return (
    <View style={styles.row}>
      <View style={styles.filterBtn}>
      <SortSelectWithSearch
        title={filterLabel}
        value={filterDescription}
        options={sortOptions}
        selectedId={selectedSortId}
        onSelect={onSelectSorting}
        testIDPrefix='advertisement-filter'
      />
      </View>

      <Pressable style={styles.searchBtn} onPress={onPressSearch} testID='advertisement-search'>
        <SymbolView name='magnifyingglass' size={18} tintColor='rgba(0,0,0,0.45)' />
      </Pressable>
    </View>
  );
});

const styles = StyleSheet.create({
  filterBtn: {
    flex: 1,
    borderWidth: 1,
    backgroundColor: '#fff',
    borderColor: 'rgba(0,0,0,0.08)',
    borderRadius: s(12),
    position: 'relative',
  },
  row: {
    flexDirection: 'row',
    gap: s(8),
    paddingHorizontal: s(16),
    marginTop: vs(8),
    marginBottom: vs(10),
  },
  searchBtn: {
    width: s(42),
    height: s(42),
    borderRadius: 10,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
