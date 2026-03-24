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

const noop = () => undefined;

export default {
  TwoItems: () => (
    <AdvertisementList
      items={[
        { ...itemBase, id: 'ad-list-1', status: 'active' as const },
        { ...itemBase, id: 'ad-list-2', status: 'moderation' as const },
      ]}
      onPressAdvertise={noop}
      onPressEdit={noop}
      onPressDelete={noop}
      onPressMore={noop}
    />
  ),
  SingleActive: () => (
    <AdvertisementList
      items={[{ ...itemBase, id: 'ad-one', status: 'active' as const }]}
      onPressAdvertise={noop}
      onPressEdit={noop}
      onPressDelete={noop}
      onPressMore={noop}
    />
  ),
  SingleModeration: () => (
    <AdvertisementList
      items={[{ ...itemBase, id: 'ad-mod', title: 'На проверке', status: 'moderation' as const }]}
      onPressAdvertise={noop}
      onPressEdit={noop}
      onPressDelete={noop}
      onPressMore={noop}
    />
  ),
  ThreeMixed: () => (
    <AdvertisementList
      items={[
        { ...itemBase, id: 'ad-a', status: 'active' as const },
        { ...itemBase, id: 'ad-b', title: 'Ноутбук', status: 'moderation' as const },
        { ...itemBase, id: 'ad-c', title: 'Монитор', status: 'active' as const },
      ]}
      onPressAdvertise={noop}
      onPressEdit={noop}
      onPressDelete={noop}
      onPressMore={noop}
    />
  ),
  FiveItems: () => (
    <AdvertisementList
      items={Array.from({ length: 5 }).map((_, i) => ({
        ...itemBase,
        id: `ad-five-${i}`,
        title: `Объявление ${i + 1}`,
        status: (i % 2 === 0 ? 'active' : 'moderation') as const,
      }))}
      onPressAdvertise={noop}
      onPressEdit={noop}
      onPressDelete={noop}
      onPressMore={noop}
    />
  ),
};
