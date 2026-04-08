import React from 'react';

import { PriceContactsWizard } from '../components/PriceContactsWizard';
import type { PriceContactsWizardProps } from '../components/PriceContactsWizard';

function buildBaseProps(override: Partial<PriceContactsWizardProps> = {}): PriceContactsWizardProps {
  return {
    mode: 'price',
    priceAmount: '300000',
    negotiable: false,
    exchangePossible: false,
    contactPhone: '+99890',
    onChangeMode: () => undefined,
    onChangePriceAmount: () => undefined,
    onToggleNegotiable: () => undefined,
    onChangeContactPhone: () => undefined,
    copy: {
      priceTabLabel: 'Цена',
      freeTabLabel: 'Бесплатно',
      exchangeTabLabel: 'Обмен',
      priceLabel: 'Цена за 1 шт',
      pricePlaceholder: '0',
      currencySuffix: 'сум',
      negotiableLabel: 'Договорная',
      contactPhoneLabel: 'Телефон',
      contactPhonePlaceholder: '+998…',
    },
    ...override,
  };
}

export default {
  Price: () => <PriceContactsWizard {...buildBaseProps()} />,
  Negotiable: () => <PriceContactsWizard {...buildBaseProps({ negotiable: true, priceAmount: '' })} />,
  Free: () => <PriceContactsWizard {...buildBaseProps({ mode: 'free', priceAmount: '' })} />,
  Exchange: () => <PriceContactsWizard {...buildBaseProps({ mode: 'exchange', exchangePossible: true, priceAmount: '' })} />,
};

