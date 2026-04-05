/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { SavedSearchCard } from './SavedSearchCard';

const baseItem = {
  id: 'ss-cosmos-1',
  sourceQuery: 'iphone',
  query: 'iPhone 15',
  categoryLabel: 'Категория',
  categoryPath: 'Электроника',
  sortByLabel: 'Сортировка',
  sortLabel: 'По дате',
  resultBadgeText: '124 объявления',
  resultBadgeTone: 'success' as const,
  emailNotifyLabel: 'Уведомления на почту',
  emailEnabled: true,
};

export default {
  SuccessTone: () => (
    <SavedSearchCard item={baseItem} onRemove={() => undefined} onPress={() => undefined} />
  ),
  MutedTone: () => (
    <SavedSearchCard
      item={{ ...baseItem, id: 'ss-cosmos-2', resultBadgeTone: 'muted', resultBadgeText: 'Нет объявлений' }}
      onRemove={() => undefined}
      onPress={() => undefined}
    />
  ),
};
