import React from 'react';

import { HomeHeroCarousel } from './HomeHeroCarousel';

import type { HomeSectionItem } from '@/screens/Home/Home.types';

const items: HomeSectionItem[] = [
  { id: 'h1', title: 'Слайд 1', subtitle: 'Описание' },
  { id: 'h2', title: 'Слайд 2', subtitle: 'Ещё текст', badge: 'New' },
];

const layout = { testLayoutWidth: 390 as const };

export default {
  Default: () => <HomeHeroCarousel {...layout} items={items} onPressItem={() => undefined} />,
  WithTitle: () => (
    <HomeHeroCarousel {...layout} title='Герой-блок' items={items} onPressItem={() => undefined} />
  ),
  Empty: () => <HomeHeroCarousel {...layout} items={[]} onPressItem={() => undefined} />,
};
