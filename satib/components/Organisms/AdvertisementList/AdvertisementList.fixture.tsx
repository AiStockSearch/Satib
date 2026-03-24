/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { AdvertisementList } from './AdvertisementList';

const itemBase = {
  title: 'Продам велосипед',
  priceText: '50 000 ₸',
  locationText: 'Алматы',
  activeText: 'Активно 2 дня',
  counts: { views: 10, likes: 3, messages: 2, comments: 1, saves: 4 },
};

export default {
  TwoItems: () => (
    <AdvertisementList
      items={[
        { ...itemBase, id: 'ad-list-1', status: 'active' },
        { ...itemBase, id: 'ad-list-2', status: 'moderation' },
      ]}
      onPressAdvertise={() => undefined}
      onPressEdit={() => undefined}
      onPressDelete={() => undefined}
      onPressMore={() => undefined}
    />
  ),
};
