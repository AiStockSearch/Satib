import React, { useState } from 'react';
import { View } from 'react-native';

import { WalletMethodOption } from './WalletMethodOption';

type WalletMethodId = 'paynet' | 'click' | 'payme';

function Wrapper({ disabled = false }: { disabled?: boolean }) {
  const [selected, setSelected] = useState<WalletMethodId>('paynet');

  return (
    <View style={{ padding: 16, gap: 12 }}>
      <WalletMethodOption
        id='paynet'
        title='Paynet'
        isSelected={selected === 'paynet'}
        onSelect={setSelected}
        disabled={disabled}
      />
      <WalletMethodOption
        id='click'
        title='Click'
        isSelected={selected === 'click'}
        onSelect={setSelected}
        disabled={disabled}
      />
      <WalletMethodOption
        id='payme'
        title='Payme'
        isSelected={selected === 'payme'}
        onSelect={setSelected}
        disabled={disabled}
      />
    </View>
  );
}

export default {
  Default: () => <Wrapper />,
  Disabled: () => <Wrapper disabled />,
};

