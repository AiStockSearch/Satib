import React from 'react';

import { SortingModalConnected } from './SortingModal.connected';

export default {
  Default: () => <SortingModalConnected visible onClose={() => {}} onSelect={() => {}} />,
  Hidden: () => <SortingModalConnected visible={false} onClose={() => {}} onSelect={() => {}} />,
  CustomOptions: () => (
    <SortingModalConnected
      visible
      onClose={() => {}}
      onSelect={() => {}}
      options={[
        { id: 'cheap', label: 'Сначала дешевле' },
        { id: 'expensive', label: 'Сначала дороже' },
      ]}
    />
  ),
  SingleOption: () => (
    <SortingModalConnected
      visible
      onClose={() => {}}
      onSelect={() => {}}
      options={[{ id: 'with-photo', label: 'Только с фото' }]}
    />
  ),
  CustomTitleAndClose: () => (
    <SortingModalConnected
      visible
      title='Сортировка объявлений'
      closeLabel='Скрыть'
      onClose={() => {}}
      onSelect={() => {}}
    />
  ),
};
