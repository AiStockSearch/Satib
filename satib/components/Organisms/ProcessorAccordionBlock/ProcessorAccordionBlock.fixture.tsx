/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { ProcessorAccordionBlock } from './ProcessorAccordionBlock';

const noop = () => undefined;

export default {
  Collapsed: () => (
    <ProcessorAccordionBlock
      expanded={false}
      title='Производитель процессора'
      summary='Intel, AMD'
      toggleTestID='category-filters-cosmos-proc-toggle'
      openModalTestID='category-filters-cosmos-proc-open'
      selectedItems={[]}
      onToggle={noop}
      onOpenModal={noop}
      onRemoveItem={noop}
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
      onToggle={noop}
      onOpenModal={noop}
      onRemoveItem={noop}
    />
  ),
  ExpandedEmpty: () => (
    <ProcessorAccordionBlock
      expanded
      title='Модель видеокарты'
      summary='Выберите из списка'
      toggleTestID='category-filters-cosmos-gpu-toggle'
      openModalTestID='category-filters-cosmos-gpu-open'
      selectedItems={[]}
      onToggle={noop}
      onOpenModal={noop}
      onRemoveItem={noop}
    />
  ),
  CollapsedLongSummary: () => (
    <ProcessorAccordionBlock
      expanded={false}
      title='Совместимость'
      summary='DDR4/DDR5, ECC, двухканальный режим, список длинный для визуала'
      toggleTestID='category-filters-cosmos-ram-toggle'
      openModalTestID='category-filters-cosmos-ram-open'
      selectedItems={[]}
      onToggle={noop}
      onOpenModal={noop}
      onRemoveItem={noop}
    />
  ),
  SingleSelection: () => (
    <ProcessorAccordionBlock
      expanded
      title='Сокет'
      summary='AM5'
      toggleTestID='category-filters-cosmos-socket-toggle'
      openModalTestID='category-filters-cosmos-socket-open'
      selectedItems={[{ id: 'am5', label: 'AM5' }]}
      onToggle={noop}
      onOpenModal={noop}
      onRemoveItem={noop}
    />
  ),
};
