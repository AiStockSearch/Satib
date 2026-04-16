import React from 'react';

import { PriceContactsWizard } from '../components/PriceContactsWizard';
import type { PriceContactsWizardProps } from '../components/PriceContactsWizard';

function buildBaseProps(override: Partial<PriceContactsWizardProps> = {}): PriceContactsWizardProps {
  return {
    mode: 'price',
    priceAmount: '300000',
    priceCurrency: 'UZS',
    negotiable: false,
    exchangePossible: false,
    contactPhone: '+99890',
    onChangeMode: () => undefined,
    onChangePriceAmount: () => undefined,
    onChangePriceCurrency: () => undefined,
    onToggleNegotiable: () => undefined,
    onChangeContactPhone: () => undefined,
    copy: {
      priceTabLabel: 'Цена',
      freeTabLabel: 'Бесплатно',
      exchangeTabLabel: 'Обмен',
      modeHintPrice: 'Укажите цену за 1 шт. Если точная цена не важна — включите «Договорная цена».',
      modeHintFree: 'Покупатель увидит, что вы отдаёте товар бесплатно. Цена не потребуется.',
      modeHintExchange: 'Покупатель увидит «Обмен». Детали можно указать в описании.',
      modeHintNegotiable: 'Покупатель увидит «Договорная цена». Цена будет скрыта.',
      priceLabel: 'Цена за 1 шт',
      pricePlaceholder: '0',
      currencyLabel: 'Валюта',
      currencyOptions: { UZS: 'сум', KZT: 'тенге', TJS: 'сомони', USD: 'доллар' },
      negotiableLabel: 'Договорная цена',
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

