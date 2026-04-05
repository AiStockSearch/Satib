/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { useTheme } from '@shopify/restyle';

import type { AppRestyleTheme } from '@/theme';

import { PaymentHistoryCard } from './PaymentHistoryCard';

function Default() {
  const theme = useTheme<AppRestyleTheme>();
  return (
    <PaymentHistoryCard
      item={{
        id: 'pay-cosmos-1',
        title: 'Пополнение кошелька',
        amountText: '+1 000 ₽',
        amountColor: theme.colors.paymentsTransactionAmountPositive,
        balanceText: 'Баланс 5 000 ₽',
        detailsTitle: 'СБП · Тинькофф',
        orderNumberText: '№ 482910',
        dateText: '5 апреля 2026',
      }}
    />
  );
}

function Interactive() {
  const theme = useTheme<AppRestyleTheme>();
  return (
    <PaymentHistoryCard
      item={{
        id: 'pay-cosmos-2',
        title: 'Списание',
        amountText: '−200 ₽',
        amountColor: theme.colors.paymentsTransactionAmountNegative,
        balanceText: 'Баланс 4 800 ₽',
        orderNumberText: '№ 482911',
        dateText: '4 апреля 2026',
      }}
      onPress={() => undefined}
    />
  );
}

export default {
  Default,
  Interactive,
};
