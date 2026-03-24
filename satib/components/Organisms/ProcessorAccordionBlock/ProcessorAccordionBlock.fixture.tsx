/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { ProcessorAccordionBlock } from './ProcessorAccordionBlock';

export default {
  Collapsed: () => (
    <ProcessorAccordionBlock
      expanded={false}
      title='Производитель процессора'
      summary='Intel, AMD'
      toggleTestID='category-filters-cosmos-proc-toggle'
      openModalTestID='category-filters-cosmos-proc-open'
      selectedItems={[]}
      onToggle={() => undefined}
      onOpenModal={() => undefined}
      onRemoveItem={() => undefined}
    />
  ),
  ExpandedWithSelection: () => (
    <ProcessorAccordionBlock
      expanded
      title='Производитель процессора'
      summary='Intel, AMD'
      toggleTestID='category-filters-cosmos-proc-toggle-exp'
      openModalTestID='category-filters-cosmos-proc-open-exp'
      selectedItems={[
        { id: 'intel', label: 'Intel' },
        { id: 'amd', label: 'AMD' },
      ]}
      onToggle={() => undefined}
      onOpenModal={() => undefined}
      onRemoveItem={() => undefined}
    />
  ),
};
