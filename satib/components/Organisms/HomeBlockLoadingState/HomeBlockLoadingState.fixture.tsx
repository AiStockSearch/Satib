/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { useTheme } from '@shopify/restyle';

import type { AppRestyleTheme } from '@/theme';

import { HomeBlockLoadingState } from './HomeBlockLoadingState';

function Default() {
  const theme = useTheme<AppRestyleTheme>();
  return (
    <HomeBlockLoadingState testID='home-block-loading-cosmos' color={theme.colors.foregroundRegular} />
  );
}

function WithMinHeight() {
  const theme = useTheme<AppRestyleTheme>();
  return (
    <HomeBlockLoadingState
      testID='home-block-loading-cosmos-tall'
      color={theme.colors.foregroundRegular}
      minHeight={120}
    />
  );
}

export default {
  Default,
  WithMinHeight,
};
