/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { CategoryFiltersMapPickerLocationModal } from './CategoryFiltersMapPickerLocationModal';

export default {
  Default: () => (
    <CategoryFiltersMapPickerLocationModal
      visible
      title="Город"
      closeLabel="Закрыть"
      options={['Ташкент', 'Самарканд']}
      onClose={() => {}}
      onSelectOption={() => {}}
    />
  ),
};

