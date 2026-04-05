/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { AdvertisementScreenFilterBar } from './AdvertisementScreenFilterBar';

const SORT_OPTIONS = [
  { id: 'new', label: 'Сначала новые' },
  { id: 'cheap', label: 'Дешевле' },
];

export default {
  Default: () => (
    <AdvertisementScreenFilterBar
      filterLabel='Сортировка'
      filterDescription='Сначала новые'
      sortOptions={SORT_OPTIONS}
      selectedSortId='new'
      titleSearchValue=''
      onSelectSorting={() => undefined}
      onPressOpenTitleSearch={() => undefined}
    />
  ),
};
