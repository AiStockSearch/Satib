import { useTheme } from '@shopify/restyle';
import React, { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { FiltersActionButton } from '@/components/Molecules/FiltersActionButton';
import { SortSelectWithSearch } from '@/components/Molecules/SortSelectWithSearch';
import type { AppRestyleTheme } from '@/theme/restyleTheme';
import { s } from '@/utils/scale';

import {
  realEstateSortFilterToolbarLayoutStyles,
  TOOLBAR_BTN_HEIGHT,
} from './RealEstateSortFilterToolbar.styles';
import type { RealEstateSortFilterToolbarProps } from './RealEstateSortFilterToolbar.types';

export const RealEstateSortFilterToolbar = memo(function RealEstateSortFilterToolbar({
  sortLabel,
  sortDescription,
  sortOptions,
  selectedSortId,
  filtersLabel,
  activeFiltersCount,
  onSelectSort,
  onPressFilters,
}: RealEstateSortFilterToolbarProps) {
  const { colors } = useTheme<AppRestyleTheme>();
  const sortWrap = useMemo(
    () =>
      StyleSheet.create({
        sortBtn: {
          flex: 1,
          borderWidth: 1,
          backgroundColor: colors.realEstateToolbarSortSurface,
          borderColor: colors.realEstateToolbarSortBorder,
          borderRadius: s(12),
          position: 'relative',
          minHeight: TOOLBAR_BTN_HEIGHT,
        },
      }),
    [colors]
  );

  return (
    <View style={realEstateSortFilterToolbarLayoutStyles.toolbar} testID='real-estate-category-sort-filter-toolbar'>
      <View style={sortWrap.sortBtn}>
        <SortSelectWithSearch
          title={sortLabel}
          value={sortDescription}
          options={sortOptions}
          selectedId={selectedSortId}
          onSelect={onSelectSort}
          testIDPrefix='real-estate-category-sort'
        />
      </View>
      <FiltersActionButton
        testID='real-estate-category-filters'
        label={filtersLabel}
        activeCount={activeFiltersCount}
        onPress={onPressFilters}
      />
    </View>
  );
});
