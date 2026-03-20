/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { AdvertisementCountsRow } from './AdvertisementCountsRow';

export default {
  Default: () => (
    <AdvertisementCountsRow
      counts={{ views: 12, likes: 5, messages: 3, comments: 4, saves: 2 }}
    />
  ),
  ZeroCounts: () => (
    <AdvertisementCountsRow
      counts={{ views: 0, likes: 0, messages: 0, comments: 0, saves: 0 }}
    />
  ),
};
