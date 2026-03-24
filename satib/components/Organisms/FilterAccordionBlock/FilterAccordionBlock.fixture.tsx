/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { View } from 'react-native';
import { Typography } from '@/components/Typography';
import { FilterAccordionBlock } from './FilterAccordionBlock';

export default {
  Collapsed: () => (
    <FilterAccordionBlock
      expanded={false}
      title='Диагональ экрана'
      collapsedSubtitle='21.5", 27"'
      toggleTestID='category-filters-cosmos-accordion-diag-toggle'
      onToggle={() => undefined}
    >
      {null}
    </FilterAccordionBlock>
  ),
  Expanded: () => (
    <FilterAccordionBlock
      expanded
      title='Рейтинг продавца'
      toggleTestID='category-filters-cosmos-accordion-rating-toggle'
      onToggle={() => undefined}
    >
      <View style={{ gap: 8 }}>
        <Typography weight='medium'>От / До (контент)</Typography>
      </View>
    </FilterAccordionBlock>
  ),
  CollapsedLongSubtitle: () => (
    <FilterAccordionBlock
      expanded={false}
      title='Память и накопители'
      collapsedSubtitle='SSD 512 ГБ + HDD 2 ТБ, много текста для переноса'
      toggleTestID='category-filters-cosmos-accordion-storage-toggle'
      onToggle={() => undefined}
    >
      {null}
    </FilterAccordionBlock>
  ),
  ExpandedRich: () => (
    <FilterAccordionBlock
      expanded
      title='Гарантия'
      toggleTestID='category-filters-cosmos-accordion-warranty-toggle'
      onToggle={() => undefined}
    >
      <View style={{ gap: 6 }}>
        <Typography weight='medium'>Официальная / Расширенная / Без гарантии</Typography>
        <Typography weight='light' style={{ opacity: 0.7 }}>
          Подсказка для покупателя
        </Typography>
      </View>
    </FilterAccordionBlock>
  ),
  CollapsedNoSubtitle: () => (
    <FilterAccordionBlock
      expanded={false}
      title='Состояние корпуса'
      toggleTestID='category-filters-cosmos-accordion-body-toggle'
      onToggle={() => undefined}
    >
      {null}
    </FilterAccordionBlock>
  ),
};
