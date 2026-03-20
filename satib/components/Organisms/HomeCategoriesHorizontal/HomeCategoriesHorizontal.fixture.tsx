import React from 'react';

import { HomeCategoriesHorizontal } from './HomeCategoriesHorizontal';

import type { HomeCategory } from '@/screens/Home/Home.types';

const mkCategory = (id: string, offerId: string): HomeCategory => ({
  id,
  label: `Категория ${id}`,
  offer: { id: offerId, title: `Оффер ${offerId}`, subtitle: 'Описание' },
});

const fewCategories: HomeCategory[] = [
  mkCategory('c1', 'o1'),
  mkCategory('c2', 'o2'),
  mkCategory('c3', 'o3'),
];

const manyCategories: HomeCategory[] = Array.from({ length: 8 }, (_, i) =>
  mkCategory(`cat-${i}`, `offer-${i}`)
);

const layout = { testLayoutWidth: 390 as const };

export default {
  Default: () => (
    <HomeCategoriesHorizontal {...layout} categories={fewCategories} onPressOffer={() => undefined} />
  ),
  WithTitle: () => (
    <HomeCategoriesHorizontal
      {...layout}
      title='Категории'
      categories={fewCategories}
      onPressOffer={() => undefined}
    />
  ),
  ManyItems: () => (
    <HomeCategoriesHorizontal
      {...layout}
      title='Много позиций'
      categories={manyCategories}
      onPressOffer={() => undefined}
    />
  ),
  Empty: () => <HomeCategoriesHorizontal {...layout} categories={[]} onPressOffer={() => undefined} />,
};
