/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { MAP_PICKER_MOCK_LISTINGS } from '@/screens/CategoryFiltersMapPicker/data/mapPickerMockListings';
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
      listings={[...MAP_PICKER_MOCK_LISTINGS].slice(0, 3)}
      expandedId={null}
      onToggleExpanded={() => {}}
    />
  ),
};

