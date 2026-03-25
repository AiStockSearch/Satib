import React, { useState } from 'react';
import { View } from 'react-native';

import { WalletTopUpAmountSection } from './WalletTopUpAmountSection';

function Wrapper({ loading = false }: { loading?: boolean }) {
  const [amount, setAmount] = useState('50000');

  return (
    <View style={{ padding: 16 }}>
      <WalletTopUpAmountSection
        title='Сумма пополнения'
        amountValue={amount}
        amountSuffix='сум'
        chipAmounts={['10 000', '50 000', '100 000']}
        onChangeAmount={setAmount}
        onPressAmountChip={(chipAmount) => setAmount(chipAmount.replace(/\s/g, ''))}
        isLoading={loading}
      />
    </View>
  );
}

export default {
  Default: () => <Wrapper />,
  Loading: () => <Wrapper loading />,
};

