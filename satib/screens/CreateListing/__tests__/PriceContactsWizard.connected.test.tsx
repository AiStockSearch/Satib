import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { PriceContactsWizard } from '../components/PriceContactsWizard/connected';

describe('PriceContactsWizard', () => {
  it('calls onChangeMode when user switches tabs', () => {
    const onChangeMode = jest.fn();

    const r = render(
      <PriceContactsWizard
        mode="price"
        priceAmount="300000"
        negotiable={false}
        exchangePossible={false}
        contactPhone=""
        onChangeMode={onChangeMode}
        onChangePriceAmount={() => undefined}
        onToggleNegotiable={() => undefined}
        onChangeContactPhone={() => undefined}
        copy={{
          priceTabLabel: 'Цена',
          freeTabLabel: 'Бесплатно',
          exchangeTabLabel: 'Обмен',
          priceLabel: 'Цена за 1 шт',
          pricePlaceholder: '0',
          currencySuffix: 'сум',
          negotiableLabel: 'Договорная',
          contactPhoneLabel: 'Телефон',
          contactPhonePlaceholder: '+998…',
        }}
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
        negotiable={false}
        exchangePossible={false}
        contactPhone=""
        onChangeMode={() => undefined}
        onChangePriceAmount={() => undefined}
        onToggleNegotiable={onToggleNegotiable}
        onChangeContactPhone={() => undefined}
        copy={{
          priceTabLabel: 'Цена',
          freeTabLabel: 'Бесплатно',
          exchangeTabLabel: 'Обмен',
          priceLabel: 'Цена за 1 шт',
          pricePlaceholder: '0',
          currencySuffix: 'сум',
          negotiableLabel: 'Договорная',
          contactPhoneLabel: 'Телефон',
          contactPhonePlaceholder: '+998…',
        }}
      />,
    );

    fireEvent.press(r.getByTestId('listing-wizard-step5-negotiable'));
    expect(onToggleNegotiable).toHaveBeenCalledWith(true);
  });
});

