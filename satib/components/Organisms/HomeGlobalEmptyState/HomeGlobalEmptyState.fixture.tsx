/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { HomeGlobalEmptyState } from './HomeGlobalEmptyState';

export default {
  Default: () => (
    <HomeGlobalEmptyState
      title='Пока пусто'
      subtitle='Попробуйте обновить экран'
      onRetry={() => undefined}
    />
  ),
};
