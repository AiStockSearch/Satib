/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { HowToOrderStepSection } from './HowToOrderStepSection';

export default {
  TitleOnly: () => <HowToOrderStepSection title='Шаг 1' />,
  WithDescription: () => (
    <HowToOrderStepSection title='Оплата' description='Выберите удобный способ оплаты заказа.' />
  ),
  WithBullets: () => (
    <HowToOrderStepSection
      title='Доставка'
      description='Варианты:'
      bullets={['Курьер', 'Пункт выдачи', 'Самовывоз']}
    />
  ),
};
