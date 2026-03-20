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
};
