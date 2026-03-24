/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { AdvertisementListingCountsRow } from './AdvertisementListingCountsRow';

const counts = { views: 120, likes: 34, calls: 5, messages: 12 };

export default {
  Default: () => <AdvertisementListingCountsRow counts={counts} />,
};
