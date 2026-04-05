/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { CategoryFiltersMapPickerTopBar } from './CategoryFiltersMapPickerTopBar';

const noop = () => undefined;

export default {
  WithDistrict: () => (
    <CategoryFiltersMapPickerTopBar
      cityLabel='Москва'
      districtLabel='ЦАО'
      districtPlaceholder='Район'
      activeFiltersCount={2}
      backAccessibilityLabel='Назад'
      onPressBack={noop}
      onPressCity={noop}
      onPressDistrict={noop}
      onPressFilters={noop}
    />
  ),
  NoDistrictNoBadge: () => (
    <CategoryFiltersMapPickerTopBar
      cityLabel='Санкт-Петербург'
      districtLabel=''
      districtPlaceholder='Выберите район'
      activeFiltersCount={0}
      backAccessibilityLabel='Назад'
      onPressBack={noop}
      onPressCity={noop}
      onPressDistrict={noop}
      onPressFilters={noop}
    />
  ),
};
