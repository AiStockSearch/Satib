/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { FavoritesTabs } from './FavoritesTabs';

const TABS = [
  { key: 'favorites' as const, label: 'Объявления', count: 2 },
  { key: 'savedSearches' as const, label: 'Поиски', count: 1 },
];

export default {
  FavoritesActive: () => (
    <FavoritesTabs tabs={TABS} activeTab='favorites' onSelectTab={() => undefined} />
  ),
  SavedSearchesActive: () => (
    <FavoritesTabs tabs={TABS} activeTab='savedSearches' onSelectTab={() => undefined} />
  ),
};
