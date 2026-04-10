/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { PaymentsSearchModal } from './PaymentsSearchModal';
import { EMPTY_PAYMENTS_SEARCH_CRITERIA } from '@/screens/Payments/Payments.types';

export default {
  Default: () => (
    <PaymentsSearchModal
      visible
      initialCriteria={{ ...EMPTY_PAYMENTS_SEARCH_CRITERIA, paymentNumber: '123' }}
      onClose={() => {}}
      onApply={() => {}}
    />
  ),
};

