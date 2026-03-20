import React from 'react';

import { HomeOfferRow } from './HomeOfferRow';

import type { HomeSectionItem } from '@/screens/Home/Home.types';

const L: HomeSectionItem = { id: 'row-l', title: 'Слева', subtitle: 'Описание L' };
const R: HomeSectionItem = { id: 'row-r', title: 'Справа', subtitle: 'Описание R', badge: '−20%' };

export default {
  Both: () => <HomeOfferRow left={L} right={R} onPressItem={() => undefined} />,
  LeftOnly: () => <HomeOfferRow left={L} right={null} onPressItem={() => undefined} />,
  RightOnly: () => <HomeOfferRow left={null} right={R} onPressItem={() => undefined} />,
};
