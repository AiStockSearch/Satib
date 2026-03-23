import React from 'react';

import { HomeRecommendationsGrid } from './HomeRecommendationsGrid';

import type { HomeSectionItem } from '@/screens/Home/Home.types';

const items: HomeSectionItem[] = [
  { id: 'r1', title: 'Рекомендация 1', subtitle: 'Описание', priceText: '' },
  { id: 'r2', title: 'Рекомендация 2', subtitle: 'Текст', priceText: '', badge: 'Топ' },
];

export default {
  Default: () => (
    <HomeRecommendationsGrid title='Вам может понравиться' items={items} onPressItem={() => undefined} />
  ),
  Empty: () => <HomeRecommendationsGrid title='Нет данных' items={[]} onPressItem={() => undefined} />,
};
