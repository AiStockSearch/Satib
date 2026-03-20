import React from 'react';

import { HomeAccordionCard } from './HomeAccordionCard';

const item = {
  id: 'acc-fix-1',
  title: 'Заголовок (в аккордеоне может не отображаться)',
  subtitle: 'Подзаголовок',
};

export default {
  Default: () => <HomeAccordionCard item={item} onPressItem={() => undefined} />,
  AnotherId: () => (
    <HomeAccordionCard item={{ ...item, id: 'other-id', title: 'Other', subtitle: 'S' }} onPressItem={() => undefined} />
  ),
};
