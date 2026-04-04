/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { appRestyleThemeLight } from '@/theme/restyleTheme';

import { HomeSubcategoryCard } from './HomeSubcategoryCard';

export default {
  Default: () => (
    <HomeSubcategoryCard
      id='cosmos-subcat'
      label='Ноутбуки'
      image={undefined}
      backgroundColor={appRestyleThemeLight.colors.notificationFeedInfoWash}
      cardWidth={160}
      onPress={() => undefined}
    />
  ),
};
