import React from 'react';

import { HomeFeaturedHorizontal } from './HomeFeaturedHorizontal';

import type { HomeSectionItem } from '@/screens/Home/Home.types';

const sampleItems: HomeSectionItem[] = [
  { id: 'f1', title: 'Избранное предложение 1', subtitle: 'Короткое описание' },
  { id: 'f2', title: 'Избранное предложение 2', subtitle: 'Ещё один оффер', badge: 'Хит' },
];

const manyItems: HomeSectionItem[] = Array.from({ length: 6 }, (_, i) => ({
  id: `feat-${i}`,
  title: `Карточка ${i + 1}`,
  subtitle: 'Подзаголовок',
}));

export default {
  Default: () => (
    <HomeFeaturedHorizontal title='Рекомендуем' items={sampleItems} onPressItem={() => undefined} />
  ),
  ManyItems: () => (
    <HomeFeaturedHorizontal title='Больше позиций' items={manyItems} onPressItem={() => undefined} />
  ),
  Empty: () => <HomeFeaturedHorizontal title='Пустая секция' items={[]} onPressItem={() => undefined} />,
};
