import React, { useState } from 'react';
import { View } from 'react-native';

import { WalletTopUpFooter } from './WalletTopUpFooter';

function Wrapper({ loading = false }: { loading?: boolean }) {
  const [isLoading, setIsLoading] = useState(loading);

  return (
    <View style={{ padding: 16 }}>
      <WalletTopUpFooter
        totalLabel='Итого'
        totalValue='120 000 сум'
        topUpButtonLabel='Пополнить'
        bonusHint='Начислим бонусы за пополнение'
        isLoading={isLoading}
        onPressTopUp={() => setIsLoading(true)}
      />
    </View>
  );
}

export default {
  Default: () => <Wrapper />,
  Loading: () => <Wrapper loading />,
};

