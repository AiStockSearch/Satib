/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { useTheme } from '@shopify/restyle';

import type { AppRestyleTheme } from '@/theme';

import { HomeInitialLoadingState } from './HomeInitialLoadingState';

function Default() {
  const theme = useTheme<AppRestyleTheme>();
  return (
    <HomeInitialLoadingState
      title='Загрузка ленты'
      subtitle='Подождите…'
      subtitleColor={theme.colors.foregroundSubdued}
    />
  );
}

export default {
  Default,
};
