import React from 'react';
import { Text } from 'react-native';

import { HomeAccordionBlock } from './HomeAccordionBlock';

import type { HomeAccordionCardItem } from '@/components/Molecules/HomeAccordionCard';

const sampleItems: HomeAccordionCardItem[] = [
  { id: 'acc-1', title: 'Карточка 1', subtitle: 'Подзаголовок 1' },
  { id: 'acc-2', title: 'Карточка 2', subtitle: 'Подзаголовок 2' },
  { id: 'acc-3', title: 'Карточка 3', subtitle: 'Подзаголовок 3' },
];

export default {
  Default: () => <HomeAccordionBlock items={sampleItems} onPressItem={() => undefined} />,
  WithTitle: () => (
    <HomeAccordionBlock title='Подборка' items={sampleItems} onPressItem={() => undefined} />
  ),
  WithChildren: () => (
    <HomeAccordionBlock title='Секция' items={sampleItems} onPressItem={() => undefined}>
      <Text testID='home-accordion-footer-slot'>Слот под каруселью</Text>
    </HomeAccordionBlock>
  ),
};
