/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { View } from 'react-native';

import { RealEstateSortFilterToolbar } from './RealEstateSortFilterToolbar';

const sortOptions = [
  { id: 'new', label: 'Новые' },
  { id: 'old', label: 'Старые' },
];

export default {
  Content: () => (
    <View style={{ paddingVertical: 8 }}>
      <RealEstateSortFilterToolbar
        sortLabel='Сортировка'
        sortDescription='Новые'
        sortOptions={sortOptions}
        selectedSortId='new'
        filtersLabel='Фильтры'
        activeFiltersCount={0}
        onSelectSort={() => undefined}
        onPressFilters={() => undefined}
      />
    </View>
  ),
  WithActiveFilters: () => (
    <View style={{ paddingVertical: 8 }}>
      <RealEstateSortFilterToolbar
        sortLabel='Сортировка'
        sortDescription='Старые'
        sortOptions={sortOptions}
        selectedSortId='old'
        filtersLabel='Фильтры'
        activeFiltersCount={4}
        onSelectSort={() => undefined}
        onPressFilters={() => undefined}
      />
    </View>
  ),
};
