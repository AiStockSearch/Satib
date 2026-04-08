import React from 'react';

import { AdvertisementCard } from './AdvertisementCard';
import { ADVERTISEMENT_CARD_COPY_RU } from './advertisementCardCopyRu';

const itemBase = {
  id: 'ad-1',
  title: 'Продам велосипед',
  priceText: '50 000 ₸',
  locationText: 'Алматы',
  activeText: 'Активно 2 дня',
  counts: { views: 10, likes: 3, messages: 2, comments: 1, saves: 4 },
};

export default {
  Active: () => (
    <AdvertisementCard
      copy={ADVERTISEMENT_CARD_COPY_RU}
      item={{ ...itemBase, status: 'active' }}
      onPressAdvertise={() => undefined}
      onPressEdit={() => undefined}
      onPressDelete={() => undefined}
      onPressMore={() => undefined}
    />
  ),
  LongTitle: () => (
    <AdvertisementCard
      copy={ADVERTISEMENT_CARD_COPY_RU}
      item={{
        ...itemBase,
        id: 'ad-3',
        status: 'active',
        title: 'Очень длинный заголовок объявления для проверки устойчивости карточки и переноса текста',
      }}
      onPressAdvertise={() => undefined}
      onPressEdit={() => undefined}
      onPressDelete={() => undefined}
      onPressMore={() => undefined}
    />
  ),
  Moderation: () => (
    <AdvertisementCard
      copy={ADVERTISEMENT_CARD_COPY_RU}
      item={{ ...itemBase, id: 'ad-2', status: 'moderation' }}
      onPressAdvertise={() => undefined}
      onPressEdit={() => undefined}
      onPressDelete={() => undefined}
      onPressMore={() => undefined}
    />
  ),
};
