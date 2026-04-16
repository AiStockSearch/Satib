/* eslint-disable lingui/no-unlocalized-strings */
import { useTheme } from '@shopify/restyle';
import React, { useMemo, useState } from 'react';

import type { AppRestyleTheme } from '@/theme';

import { PriceContactsWizardView } from './screen';
import { createPriceContactsWizardStyles } from './styles';

const copy = {
  priceTabLabel: 'Цена',
  freeTabLabel: 'Бесплатно',
  exchangeTabLabel: 'Обмен',
  modeHintPrice: 'Укажите цену за 1 шт. Если точная цена не важна — включите «Договорная цена».',
  modeHintFree: 'Покупатель увидит, что вы отдаёте товар бесплатно. Цена не потребуется.',
  modeHintExchange: 'Покупатель увидит «Обмен». Детали можно указать в описании.',
  modeHintNegotiable: 'Покупатель увидит «Договорная цена». Цена будет скрыта.',
  priceLabel: 'Цена',
  pricePlaceholder: '0',
  currencyLabel: 'Валюта',
  currencyOptions: { UZS: 'сум', KZT: 'тенге', TJS: 'сомони', USD: 'доллар' },
  negotiableLabel: 'Торг',
  contactPhoneLabel: 'Телефон',
  contactPhonePlaceholder: '+7 (___) ___-__-__',
};

export default {
  Price: () => {
    const theme = useTheme<AppRestyleTheme>();
    const styles = useMemo(() => createPriceContactsWizardStyles(theme.colors), [theme.colors]);
    const [mode, setMode] = useState<'price' | 'free' | 'exchange'>('price');
    const [priceAmount, setPriceAmount] = useState('15000');
    const [priceCurrency, setPriceCurrency] = useState<'UZS' | 'KZT' | 'TJS' | 'USD'>('UZS');
    const [negotiable, setNegotiable] = useState(false);
    const [contactPhone, setContactPhone] = useState('+7 999 123-45-67');

    return (
      <PriceContactsWizardView
        mode={mode}
        priceAmount={priceAmount}
        priceCurrency={priceCurrency}
        negotiable={negotiable}
        contactPhone={contactPhone}
        copy={copy}
        styles={styles}
        onPressMode={setMode}
        onChangePriceAmount={setPriceAmount}
        onChangePriceCurrency={setPriceCurrency}
        onToggleNegotiable={setNegotiable}
        onChangeContactPhone={setContactPhone}
      />
    );
  },

  Negotiable: () => {
    const theme = useTheme<AppRestyleTheme>();
    const styles = useMemo(() => createPriceContactsWizardStyles(theme.colors), [theme.colors]);

    return (
      <PriceContactsWizardView
        mode="price"
        priceAmount="15000"
        priceCurrency="UZS"
        negotiable={true}
        contactPhone="+7 999 123-45-67"
        copy={copy}
        styles={styles}
        onPressMode={() => undefined}
        onChangePriceAmount={() => undefined}
        onChangePriceCurrency={() => undefined}
        onToggleNegotiable={() => undefined}
        onChangeContactPhone={() => undefined}
      />
    );
  },

  Free: () => {
    const theme = useTheme<AppRestyleTheme>();
    const styles = useMemo(() => createPriceContactsWizardStyles(theme.colors), [theme.colors]);

    return (
      <PriceContactsWizardView
        mode="free"
        priceAmount=""
        priceCurrency="UZS"
        negotiable={false}
        contactPhone="+7 999 123-45-67"
        copy={copy}
        styles={styles}
        onPressMode={() => undefined}
        onChangePriceAmount={() => undefined}
        onChangePriceCurrency={() => undefined}
        onToggleNegotiable={() => undefined}
        onChangeContactPhone={() => undefined}
      />
    );
  },

  Exchange: () => {
    const theme = useTheme<AppRestyleTheme>();
    const styles = useMemo(() => createPriceContactsWizardStyles(theme.colors), [theme.colors]);

    return (
      <PriceContactsWizardView
        mode="exchange"
        priceAmount=""
        priceCurrency="UZS"
        negotiable={false}
        contactPhone="+7 999 123-45-67"
        copy={copy}
        styles={styles}
        onPressMode={() => undefined}
        onChangePriceAmount={() => undefined}
        onChangePriceCurrency={() => undefined}
        onToggleNegotiable={() => undefined}
        onChangeContactPhone={() => undefined}
      />
    );
  },

  PriceEmpty: () => {
    const theme = useTheme<AppRestyleTheme>();
    const styles = useMemo(() => createPriceContactsWizardStyles(theme.colors), [theme.colors]);

    return (
      <PriceContactsWizardView
        mode="price"
        priceAmount=""
        priceCurrency="UZS"
        negotiable={false}
        contactPhone=""
        copy={copy}
        styles={styles}
        onPressMode={() => undefined}
        onChangePriceAmount={() => undefined}
        onChangePriceCurrency={() => undefined}
        onToggleNegotiable={() => undefined}
        onChangeContactPhone={() => undefined}
      />
    );
  },
};
