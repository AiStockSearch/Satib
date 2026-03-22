/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { MarketingContactsBlock } from './MarketingContactsBlock';

const baseProps = {
  title: 'Контакты',
  subtitle: 'Если у вас есть вопросы или предложения, пожалуйста, свяжитесь с нами',
  ctaLabel: 'Написать нам',
  onPressCta: () => undefined,
  handlePressRow: () => undefined,
};

export default {
  Default: () => (
    <MarketingContactsBlock
      {...baseProps}
      items={[
        { type: 'phone', label: 'Телефон', value: '+998-71-120-55-00' },
        { type: 'email', label: 'Email', value: 'support@satib.uz' },
      ]}
    />
  ),
  SingleItem: () => (
    <MarketingContactsBlock
      {...baseProps}
      items={[{ type: 'phone', label: 'Телефон', value: '+998-71-120-55-00' }]}
    />
  ),
  ManyItems: () => (
    <MarketingContactsBlock
      {...baseProps}
      items={Array.from({ length: 5 }).map((_, i) => ({
        type: (['phone', 'email', 'address', 'time'] as const)[i % 4],
        label: `Label ${i}`,
        value: `Value ${i}`,
      }))}
    />
  ),
  EmptyItems: () => <MarketingContactsBlock {...baseProps} items={[]} />,
  LongText: () => (
    <MarketingContactsBlock
      {...baseProps}
      title="Очень длинный заголовок блока контактов с переносами и проверкой центрирования"
      subtitle="Очень длинный подзаголовок: если у вас возникли вопросы по размещению объявлений, оплате, модерации или техническим сбоям — напишите нам, и мы ответим в рабочее время."
      ctaLabel="Очень длинная подпись на кнопке призыва к действию"
      items={[
        {
          type: 'phone',
          label: 'Многоканальный телефон поддержки и горячая линия',
          value: '+998 (71) 120-55-00, доб. 123 / +998 (90) 123-45-67',
        },
        {
          type: 'email',
          label: 'Электронная почта для юридических и коммерческих вопросов',
          value: 'long-support-address@very-long-subdomain.satib.uz',
        },
        {
          type: 'address',
          label: 'Юридический и фактический адрес офиса представительства',
          value:
            '100000, Республика Узбекистан, г. Ташкент, условный проспект Длинных Названий, д. 00, корп. А, офис 999, вход со двора',
        },
        {
          type: 'time',
          label: 'Режим работы службы поддержки пользователей',
          value: 'Пн–Пт 09:00–20:00, Сб 10:00–16:00, вс — выходной (местное время)',
        },
      ]}
    />
  ),
};
