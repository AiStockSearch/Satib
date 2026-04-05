/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { ListingDetailsMainSection } from './ListingDetailsMainSection';

export default {
  Default: () => (
    <ListingDetailsMainSection
      callLabel='Позвонить'
      chatLabel='Написать'
      statusTags={['В наличии', 'Доставка']}
      title='Ноутбук для работы и учёбы'
      priceText='125 000 ₽'
      onPressCall={() => undefined}
      onPressChat={() => undefined}
    />
  ),
  NoPrice: () => (
    <ListingDetailsMainSection
      callLabel='Позвонить'
      chatLabel='Чат'
      statusTags={[]}
      title='Без цены в объявлении'
      priceText=''
      onPressCall={() => undefined}
      onPressChat={() => undefined}
    />
  ),
};
