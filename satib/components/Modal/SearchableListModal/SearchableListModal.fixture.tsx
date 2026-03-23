import React from 'react';
import { SearchableListModalConnected } from './SearchableListModal.connected';

const baseItems = [
  { id: 'apple', label: 'Apple (iPhone)', keywords: ['iphone', 'ios'] },
  { id: 'xiaomi', label: 'Xiaomi', keywords: ['android'] },
  { id: 'realme', label: 'Realme', keywords: ['android'] },
  { id: 'huawei', label: 'Huawei', keywords: ['android'] },
];

const longList = Array.from({ length: 120 }).map((_, idx) => ({
  id: `item-${idx + 1}`,
  label: `Элемент ${idx + 1}`,
}));

export default {
  LocalDefault: () => (
    <SearchableListModalConnected
      visible
      onClose={() => {}}
      items={baseItems}
      defaultSearchValue=""
    />
  ),
  LocalEmpty: () => (
    <SearchableListModalConnected
      visible
      onClose={() => {}}
      items={baseItems}
      defaultSearchValue="zzz"
    />
  ),
  RemoteLoading: () => (
    <SearchableListModalConnected
      visible
      onClose={() => {}}
      loading
      items={[]}
      onSearchChange={() => {}}
    />
  ),
  RemoteError: () => (
    <SearchableListModalConnected
      visible
      onClose={() => {}}
      items={[]}
      errorText="Ошибка загрузки"
      onRetry={() => {}}
      onSearchChange={() => {}}
    />
  ),
  RemoteLongList: () => (
    <SearchableListModalConnected
      visible
      onClose={() => {}}
      items={longList}
      hasMore
      onLoadMore={() => {}}
      onSearchChange={() => {}}
    />
  ),
  RemoteLongListKeyboard: () => (
    <SearchableListModalConnected
      visible
      onClose={() => {}}
      items={longList}
      hasMore
      defaultSearchValue="Элемент 1"
      onLoadMore={() => {}}
      onSearchChange={() => {}}
    />
  ),
  MultiSelect: () => (
    <SearchableListModalConnected
      visible
      onClose={() => {}}
      mode="multi"
      items={baseItems}
      selectedIds={['apple', 'xiaomi']}
      onChangeSelection={() => {}}
      onSubmitSelection={() => {}}
    />
  ),
  SingleSelectWithPreselected: () => (
    <SearchableListModalConnected
      visible
      onClose={() => {}}
      mode="single"
      items={baseItems}
      selectedIds={['apple']}
      onChangeSelection={() => {}}
    />
  ),
  SearchDisabled: () => (
    <SearchableListModalConnected
      visible
      onClose={() => {}}
      searchEnabled={false}
      items={baseItems}
    />
  ),
};
