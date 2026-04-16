import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { PriceContactsWizard } from '../components/PriceContactsWizard/connected';

describe('PriceContactsWizard', () => {
  const buildCopyFixture = () => ({
    priceTabLabel: 'Цена',
    freeTabLabel: 'Бесплатно',
    exchangeTabLabel: 'Обмен',
    priceLabel: 'Цена за 1 шт',
    pricePlaceholder: '0',
    currencyLabel: 'Валюта',
    currencyOptions: { UZS: 'сум', KZT: 'тенге', TJS: 'сомони', USD: 'доллар' },
    negotiableLabel: 'Договорная',
    contactPhoneLabel: 'Телефон',
    contactPhonePlaceholder: '+998…',
  });

  it('calls onChangeMode when user switches tabs', () => {
    const onChangeMode = jest.fn();

    const r = render(
      <PriceContactsWizard
        mode="price"
        priceAmount="300000"
        priceCurrency="UZS"
        negotiable={false}
        exchangePossible={false}
        contactPhone=""
        onChangeMode={onChangeMode}
        onChangePriceAmount={() => undefined}
        onToggleNegotiable={() => undefined}
        onChangeContactPhone={() => undefined}
        copy={buildCopyFixture()}
      />,
    );

    fireEvent.press(r.getByTestId('listing-wizard-step5-tab-free'));
    fireEvent.press(r.getByTestId('listing-wizard-step5-tab-exchange'));

    expect(onChangeMode).toHaveBeenNthCalledWith(1, 'free');
    expect(onChangeMode).toHaveBeenNthCalledWith(2, 'exchange');
  });

  it('toggles negotiable switch', () => {
    const onToggleNegotiable = jest.fn();

    const r = render(
      <PriceContactsWizard
        mode="price"
        priceAmount=""
        priceCurrency="UZS"
        negotiable={false}
        exchangePossible={false}
        contactPhone=""
        onChangeMode={() => undefined}
        onChangePriceAmount={() => undefined}
        onToggleNegotiable={onToggleNegotiable}
        onChangeContactPhone={() => undefined}
        copy={buildCopyFixture()}
      />,
    );

    fireEvent.press(r.getByTestId('listing-wizard-step5-negotiable'));
    expect(onToggleNegotiable).toHaveBeenCalledWith(true);
  });

  it('hides negotiable toggle for free and exchange modes', () => {
    const baseCopy = { ...buildCopyFixture(), negotiableLabel: 'Договорная цена' };

    const free = render(
      <PriceContactsWizard
        mode="free"
        priceAmount=""
        priceCurrency="UZS"
        negotiable={false}
        exchangePossible={false}
        contactPhone=""
        onChangeMode={() => undefined}
        onChangePriceAmount={() => undefined}
        onToggleNegotiable={() => undefined}
        onChangeContactPhone={() => undefined}
        copy={baseCopy}
      />,
    );
    expect(free.queryByTestId('listing-wizard-step5-negotiable-row')).toBeNull();

    const exchange = render(
      <PriceContactsWizard
        mode="exchange"
        priceAmount=""
        priceCurrency="UZS"
        negotiable={false}
        exchangePossible={true}
        contactPhone=""
        onChangeMode={() => undefined}
        onChangePriceAmount={() => undefined}
        onToggleNegotiable={() => undefined}
        onChangeContactPhone={() => undefined}
        copy={baseCopy}
      />,
    );
    expect(exchange.queryByTestId('listing-wizard-step5-negotiable-row')).toBeNull();
  });

  it('changes currency when user presses currency tab', () => {
    const onChangePriceCurrency = jest.fn();
    const r = render(
      <PriceContactsWizard
        mode="price"
        priceAmount="300000"
        priceCurrency="UZS"
        negotiable={false}
        exchangePossible={false}
        contactPhone=""
        onChangeMode={() => undefined}
        onChangePriceAmount={() => undefined}
        onChangePriceCurrency={onChangePriceCurrency}
        onToggleNegotiable={() => undefined}
        onChangeContactPhone={() => undefined}
        copy={buildCopyFixture()}
      />,
    );

    fireEvent.press(r.getByTestId('listing-wizard-step5-currency-KZT'));
    expect(onChangePriceCurrency).toHaveBeenCalledWith('KZT');
  });

  it('renders currency tabs from copy.currencyOptions labels', () => {
    const copy = {
      ...buildCopyFixture(),
      currencyOptions: { UZS: 'som', KZT: 'tenge', TJS: 'somoni', USD: 'dollar' },
    };

    const r = render(
      <PriceContactsWizard
        mode="price"
        priceAmount="100"
        priceCurrency="UZS"
        negotiable={false}
        exchangePossible={false}
        contactPhone=""
        onChangeMode={() => undefined}
        onChangePriceAmount={() => undefined}
        onChangePriceCurrency={() => undefined}
        onToggleNegotiable={() => undefined}
        onChangeContactPhone={() => undefined}
        copy={copy}
      />,
    );

    expect(r.getByText('som')).toBeTruthy();
    expect(r.getByText('tenge')).toBeTruthy();
    expect(r.getByText('somoni')).toBeTruthy();
    expect(r.getByText('dollar')).toBeTruthy();
  });
});

