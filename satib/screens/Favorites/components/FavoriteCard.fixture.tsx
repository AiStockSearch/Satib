/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { FavoriteCard } from './FavoriteCard';

const baseItem = {
  id: 'fav-cosmos-1',
  imageUri: 'https://picsum.photos/seed/fav-cosmos/200/200',
  priceText: '99 000 ₽',
  title: 'Тестовое объявление',
  subtitle: 'Москва',
  isLiked: true,
};

export default {
  Liked: () => <FavoriteCard item={baseItem} onToggleLike={() => undefined} />,
  NotLiked: () => (
    <FavoriteCard item={{ ...baseItem, id: 'fav-cosmos-2', isLiked: false }} onToggleLike={() => undefined} />
  ),
};
