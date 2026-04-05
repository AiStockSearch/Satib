import React, { useState } from 'react';
import { View } from 'react-native';

import { SortSelectWithSearch } from './SortSelectWithSearch';
const OPTIONS: Array<{ id: string; label: string }> = [
  { id: 'new', label: 'Сначала новые' },
  { id: 'old', label: 'Сначала старые' },
  { id: 'cheap', label: 'Сначала дешёвые' },
  { id: 'expensive', label: 'Сначала дорогие' },
];

function Wrapper({ initialSelectedId = 'new' }: { initialSelectedId?: string }) {
  const [selectedId, setSelectedId] = useState(initialSelectedId);
  const selectedLabel = OPTIONS.find((x) => x.id === selectedId)?.label ?? '—';

  return (
    <View style={{ padding: 16 }}>
      <SortSelectWithSearch
        title='Сортировка'
        value={selectedLabel}
        options={OPTIONS}
        selectedId={selectedId}
        onSelect={setSelectedId}
        testIDPrefix='cosmos-sort-select'
      />
    </View>
  );
}

export default {
  Default: () => <Wrapper />,
  SelectedCheap: () => <Wrapper initialSelectedId='cheap' />,
};

