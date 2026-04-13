/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { EMPTY_PAYMENTS_SEARCH_CRITERIA } from '@/screens/Payments/Payments.types';

import { PaymentsSearchModal } from './PaymentsSearchModal';

describe('PaymentsSearchModal', () => {
  it('applies typed criteria from inputs', () => {
    const onApply = jest.fn();
    const onClose = jest.fn();

    const { getByTestId } = render(
      <LinguiProvider>
        <PaymentsSearchModal
          visible
          initialCriteria={EMPTY_PAYMENTS_SEARCH_CRITERIA}
          onClose={onClose}
          onApply={onApply}
        />
      </LinguiProvider>
    );

    expect(getByTestId('payments-search-modal-fields-scroll')).toBeTruthy();

    fireEvent.changeText(getByTestId('payments-search-modal-amount-from'), '1000');
    fireEvent.changeText(getByTestId('payments-search-modal-payment-number'), '780ffa48');
    fireEvent.changeText(getByTestId('payments-search-modal-product-query'), 'MacBook');
    fireEvent.press(getByTestId('payments-search-modal-apply'));

    expect(onApply).toHaveBeenCalledWith({
      amountFrom: '1000',
      amountTo: '',
      dateFrom: '',
      dateTo: '',
      paymentNumber: '780ffa48',
      productQuery: 'MacBook',
    });
    expect(onClose).toHaveBeenCalled();
  });

  it('resets all criteria', () => {
    const onApply = jest.fn();
    const onClose = jest.fn();

    const { getByTestId } = render(
      <LinguiProvider>
        <PaymentsSearchModal
          visible
          initialCriteria={{
            amountFrom: '10',
            amountTo: '20',
            dateFrom: '01.01.2026',
            dateTo: '02.01.2026',
            paymentNumber: '123',
            productQuery: 'test',
          }}
          onClose={onClose}
          onApply={onApply}
        />
      </LinguiProvider>
    );

    fireEvent.press(getByTestId('payments-search-modal-reset'));

    expect(onApply).toHaveBeenCalledWith(EMPTY_PAYMENTS_SEARCH_CRITERIA);
    expect(onClose).toHaveBeenCalled();
  });
});

