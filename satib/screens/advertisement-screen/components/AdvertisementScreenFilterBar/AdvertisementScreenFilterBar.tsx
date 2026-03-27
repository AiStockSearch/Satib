import React, { memo, useMemo } from 'react';
import { Keyboard, Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { SymbolView } from 'expo-symbols';

import { SortSelectWithSearch } from '@/components/Molecules/SortSelectWithSearch';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';

import type { AdvertisementScreenFilterBarProps } from './AdvertisementScreenFilterBar.types';

function createAdvertisementScreenFilterBarStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    filterBtn: {
      flex: 1,
      borderWidth: 1,
      backgroundColor: colors.advertisementFilterSurface,
      borderColor: colors.advertisementFilterHairlineBorder,
      borderRadius: s(12),
      position: 'relative',
      minWidth: 0,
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
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.advertisementFilterSurface,
      borderColor: colors.advertisementFilterHairlineBorder,
      borderWidth: 1,
      borderRadius: s(12),
    },
    
    searchButton: {
      flex: 1,
      borderWidth: 1,
      borderRadius: s(12),
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.advertisementFilterSurface,
      borderColor: colors.advertisementFilterHairlineBorder,
      minHeight: vs(48),
    },
    searchHint: {
      position: 'absolute',
      bottom: vs(4),
      left: 0,
      right: 0,
      alignItems: 'center',
    },
    searchHintText: {
      fontSize: 10,
      color: colors.advertisementHeaderIconSecondary,
      maxWidth: s(46),
    },
  });
}

export const AdvertisementScreenFilterBar = memo(function AdvertisementScreenFilterBar({
  filterLabel,
  filterDescription,
  sortOptions,
  selectedSortId,
  onSelectSorting,
  onPressOpenTitleSearch,
}: AdvertisementScreenFilterBarProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createAdvertisementScreenFilterBarStyles(theme.colors), [theme.colors]);
  const iconMuted = theme.colors.advertisementHeaderIconSecondary;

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

      <Pressable style={styles.searchBtn} onPress={()=>{
        Keyboard.dismiss();
        onPressOpenTitleSearch();
      }} testID='advertisement-search'>
        <SymbolView name='magnifyingglass' size={18} tintColor={iconMuted} />
      </Pressable>
    </View>
  );
});
