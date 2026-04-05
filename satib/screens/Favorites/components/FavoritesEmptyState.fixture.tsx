/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { FavoritesEmptyState } from './FavoritesEmptyState';

export default {
  Default: () => (
    <FavoritesEmptyState
      title='Нет избранного'
      subtitle='Добавляйте объявления в избранное'
      icon='heart'
    />
  ),
};
