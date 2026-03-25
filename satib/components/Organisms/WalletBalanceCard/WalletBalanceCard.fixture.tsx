import React from 'react';
import { View } from 'react-native';

import { WalletBalanceCard } from './WalletBalanceCard';

export default {
  Default: () => (
    <View style={{ padding: 16 }}>
      <WalletBalanceCard balanceLabel='Баланс' balanceValue='120 000 сум' bonusPillLabel='+ 5 000 бонусов' />
    </View>
  ),
  BigValue: () => (
    <View style={{ padding: 16 }}>
      <WalletBalanceCard balanceLabel='Баланс' balanceValue='9 999 999 999 сум' bonusPillLabel='+ 99 999 бонусов' />
    </View>
  ),
};

