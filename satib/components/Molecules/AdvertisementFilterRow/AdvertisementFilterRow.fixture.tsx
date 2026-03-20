/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { AdvertisementFilterRow } from './AdvertisementFilterRow';

export default {
  Default: () => (
    <AdvertisementFilterRow
      filterLabel='Все объявления'
      onPressFilter={() => undefined}
      onPressSearch={() => undefined}
    />
  ),
};
