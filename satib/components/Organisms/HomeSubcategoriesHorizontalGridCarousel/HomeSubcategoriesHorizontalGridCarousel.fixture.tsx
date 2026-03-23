import React from 'react';

import { HomeSubcategoriesHorizontalGridCarousel } from './HomeSubcategoriesHorizontalGridCarousel';

import type { HomeCategory } from '@/screens/Home/Home.types';

const mk = (id: string, label: string, offerId: string): HomeCategory => ({
  id,
  label,
  offer: { id: offerId, title: `Offer ${offerId}`, subtitle: 's', priceText: '' },
});

const few: HomeCategory[] = [
  mk('c1', 'Кат 1', 'o1'),
  mk('c2', 'Кат 2', 'o2'),
  mk('c3', 'Кат 3', 'o3'),
];

const many: HomeCategory[] = Array.from({ length: 10 }, (_, i) => mk(`id-${i}`, `Label ${i}`, `off-${i}`));

const layout = { testLayoutWidth: 390 as const };

export default {
  Default: () => (
    <HomeSubcategoriesHorizontalGridCarousel {...layout} categories={few} onPressCategory={() => undefined} />
  ),
  Many: () => (
    <HomeSubcategoriesHorizontalGridCarousel {...layout} categories={many} onPressCategory={() => undefined} />
  ),
  Empty: () => (
    <HomeSubcategoriesHorizontalGridCarousel {...layout} categories={[]} onPressCategory={() => undefined} />
  ),
};
