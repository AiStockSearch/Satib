import React, { useState } from 'react';
import { View } from 'react-native';

import { WalletTopUpMethodSection } from './WalletTopUpMethodSection';

type WalletMethodId = 'paynet' | 'click' | 'payme';

function Wrapper({ loading = false }: { loading?: boolean }) {
  const [selected, setSelected] = useState<WalletMethodId>('paynet');

  return (
    <View style={{ padding: 16 }}>
      <WalletTopUpMethodSection
        title='Способ оплаты'
        methods={[
          { id: 'paynet', title: 'Paynet' },
          { id: 'click', title: 'Click' },
          { id: 'payme', title: 'Payme' },
        ]}
        selectedMethodId={selected}
        onSelectMethod={setSelected}
        isLoading={loading}
      />
    </View>
  );
}

export default {
  Default: () => <Wrapper />,
  Loading: () => <Wrapper loading />,
};

