/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { ReviewItemCard } from './ReviewItemCard';

const baseItem = {
  id: 'rev-1',
  authorName: 'Покупатель',
  dateText: '12 марта 2026',
  productText: 'iPhone 15',
  text: 'Всё отлично, рекомендую.',
  rating: 5,
};

export default {
  WithoutReply: () => (
    <ReviewItemCard
      item={baseItem}
      productLinePrefix='Товар'
      replyCtaLabel='Ответить'
      onPressMore={() => undefined}
      onPressReply={() => undefined}
    />
  ),
  WithReply: () => (
    <ReviewItemCard
      item={{
        ...baseItem,
        id: 'rev-2',
        reply: {
          authorName: 'Вы',
          dateText: '13 марта 2026',
          text: 'Спасибо за отзыв!',
        },
      }}
      productLinePrefix='Товар'
      replyCtaLabel='Ответить'
      onPressMore={() => undefined}
      onPressReply={() => undefined}
    />
  ),
};
