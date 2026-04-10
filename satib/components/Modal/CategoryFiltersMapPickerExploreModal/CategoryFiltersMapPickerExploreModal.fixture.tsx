/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { MAP_PICKER_LISTINGS } from '@/screens/CategoryFiltersMapPicker/data/mapPickerListings';
import { CategoryFiltersMapPickerExploreModal } from './CategoryFiltersMapPickerExploreModal';

export default {
  Default: () => (
    <CategoryFiltersMapPickerExploreModal
      visible
      onClose={() => {}}
      title="Объявления рядом"
      expandHint="Нажмите для адреса"
      searchPlaceholder="Поиск"
      searchQuery=""
      onChangeSearchQuery={() => {}}
      listings={[...MAP_PICKER_LISTINGS].slice(0, 3)}
      expandedId={null}
      onToggleExpanded={() => {}}
    />
  ),
};

