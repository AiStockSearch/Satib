import React from 'react';

import { HomeOfferCard } from '../HomeOfferCard';

import type { HomeSectionItem } from '@/screens/Home/Home.types';

const baseItem: HomeSectionItem = {
  id: 'offer-fix-1',
  title: 'Длинное название предложения в две строки максимум',
  priceText: '278 878',
  currencyCode: 'сум',
  subtitle: 'Краткое описание оффера для карточки',
};

export default {
  Grid: () => <HomeOfferCard item={baseItem} variant='grid' onPress={() => undefined} />,
  GridImageCarousel: () => (
    <HomeOfferCard
      item={{
        ...baseItem,
        id: 'offer-grid-carousel',
        image: [
          { uri: 'https://picsum.photos/seed/offer-grid-1/640/420' },
          { uri: 'https://picsum.photos/seed/offer-grid-2/640/420' },
          { uri: 'https://picsum.photos/seed/offer-grid-3/640/420' },
        ],
      }}
      variant='grid'
      onPress={() => undefined}
    />
  ),
  GridWithBadge: () => (
    <HomeOfferCard item={{ ...baseItem, id: 'offer-badge', badge: 'Акция' }} variant='grid' onPress={() => undefined} />
  ),
  Featured: () => (
    <HomeOfferCard
      item={{ ...baseItem, id: 'offer-feat' }}
      variant='featured'
      chipLabel='Для бизнеса'
      ctaLabel='Подать заявку'
      onPress={() => undefined}
    />
  ),
  FeaturedPromoRu: () => (
    <HomeOfferCard
      item={{
        id: 'offer-promo',
        badge: 'Для бизнеса',
        title: 'Выгодное место для вашей рекламы',
        subtitle: 'Разместите предложение и получите отклики',
      }}
      variant='featured'
      chipLabel='Для бизнеса'
      ctaLabel='Подать заявку'
      onPress={() => undefined}
    />
  ),
};

