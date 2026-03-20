import React from 'react';

import { HomeOffersGrid } from './HomeOffersGrid';

import type { HomeSectionItem } from '@/screens/Home/Home.types';

const items: HomeSectionItem[] = [
  { id: 'g1', title: 'Оффер 1', subtitle: 'Описание' },
  { id: 'g2', title: 'Оффер 2', subtitle: 'Текст' },
  { id: 'g3', title: 'Оффер 3', subtitle: 'Ещё' },
];

export default {
  Default: () => <HomeOffersGrid title='Сетка офферов' items={items} onPressItem={() => undefined} />,
  Empty: () => <HomeOffersGrid title='Пусто' items={[]} onPressItem={() => undefined} />,
};
