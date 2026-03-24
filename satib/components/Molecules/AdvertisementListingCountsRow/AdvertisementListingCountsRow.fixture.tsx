/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { AdvertisementListingCountsRow } from './AdvertisementListingCountsRow';

export default {
  Default: () => (
    <AdvertisementListingCountsRow
      counts={{ views: 120, likes: 34, calls: 5, messages: 12 }}
    />
  ),
  AllZeros: () => (
    <AdvertisementListingCountsRow counts={{ views: 0, likes: 0, calls: 0, messages: 0 }} />
  ),
  HighTraffic: () => (
    <AdvertisementListingCountsRow
      counts={{ views: 9999, likes: 888, calls: 120, messages: 450 }}
    />
  ),
  MessagesHeavy: () => (
    <AdvertisementListingCountsRow
      counts={{ views: 12, likes: 3, calls: 1, messages: 240 }}
    />
  ),
  Balanced: () => (
    <AdvertisementListingCountsRow
      counts={{ views: 500, likes: 100, calls: 40, messages: 80 }}
    />
  ),
};
