import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { SymbolView } from 'expo-symbols';

import { Typography } from '@/components/Typography';
import { s, vs } from '@/utils/scale';

import type { AdvertisementScreenFilterBarProps } from './AdvertisementScreenFilterBar.types';

export const AdvertisementScreenFilterBar = memo(function AdvertisementScreenFilterBar({
  filterLabel,
  onPressFilter,
  onPressSearch,
}: AdvertisementScreenFilterBarProps) {
  return (
    <View style={styles.row}>
      <Pressable style={styles.filterBtn} onPress={onPressFilter} testID='advertisement-filter'>
        <Typography variant='body' weight='regular' style={styles.filterText}>
          {filterLabel}
        </Typography>
        <SymbolView
          name={{ ios: 'chevron.down', android: 'expand_more', web: 'expand_more' }}
          size={16}
          tintColor='rgba(0,0,0,0.45)'
        />
      </Pressable>
      <Pressable style={styles.searchBtn} onPress={onPressSearch} testID='advertisement-search'>
        <SymbolView name='magnifyingglass' size={18} tintColor='rgba(0,0,0,0.45)' />
      </Pressable>
    </View>
  );
});

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: s(8),
    paddingHorizontal: s(16),
    marginTop: vs(8),
    marginBottom: vs(10),
  },
  filterBtn: {
    flex: 1,
    minHeight: vs(42),
    borderRadius: 10,
    backgroundColor: '#fff',
    paddingHorizontal: s(12),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  filterText: { color: '#2A2A2A' },
  searchBtn: {
    width: s(42),
    height: s(42),
    borderRadius: 10,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
