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
};
