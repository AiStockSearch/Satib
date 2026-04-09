/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { AdvertisementScreenFilterBar } from './AdvertisementScreenFilterBar';

export default {
  Default: () => (
    <AdvertisementScreenFilterBar
      sortSectionTitle='Сортировать по'
      sortCurrentLabel='Новые'
      selectedSortId='new'
      onPressOpenSortModal={() => undefined}
      searchValue=''
      onSearchChange={() => undefined}
      searchPlaceholder='Название или город'
      hasActiveSearch={false}
      onPressExpandSearchModal={() => undefined}
    />
  ),
  SearchActive: () => (
    <AdvertisementScreenFilterBar
      sortSectionTitle='Сортировать по'
      sortCurrentLabel='Релевантные'
      selectedSortId='old'
      onPressOpenSortModal={() => undefined}
      searchValue='Алматы'
      onSearchChange={() => undefined}
      searchPlaceholder='Название или город'
      hasActiveSearch
      onPressExpandSearchModal={() => undefined}
    />
  ),
};
