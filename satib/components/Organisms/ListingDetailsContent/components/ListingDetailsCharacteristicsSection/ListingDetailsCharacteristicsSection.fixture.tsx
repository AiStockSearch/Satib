/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { ListingDetailsCharacteristicsSection } from '../ListingDetailsCharacteristicsSection';

const CHARS = [
  { id: '1', label: 'Состояние', value: 'Новое' },
  { id: '2', label: 'Бренд', value: 'Apple' },
  { id: '3', label: 'Память', value: '512 ГБ' },
];

export default {
  Collapsed: () => (
    <ListingDetailsCharacteristicsSection
      sectionTitle='Характеристики'
      showAllLabel='Показать все'
      collapseLabel='Свернуть'
      characteristics={CHARS}
      isExpanded={false}
      onPressAllCharacteristics={() => undefined}
    />
  ),
  Expanded: () => (
    <ListingDetailsCharacteristicsSection
      sectionTitle='Характеристики'
      showAllLabel='Показать все'
      collapseLabel='Свернуть'
      characteristics={[...CHARS, { id: '4', label: 'Цвет', value: 'Серый' }]}
      isExpanded
      onPressAllCharacteristics={() => undefined}
    />
  ),
};
