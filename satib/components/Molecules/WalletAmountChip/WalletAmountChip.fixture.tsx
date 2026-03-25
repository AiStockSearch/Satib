import React from 'react';
import { View } from 'react-native';

import { WalletAmountChip } from './WalletAmountChip';

export default {
  Default: () => (
    <View style={{ padding: 16, flexDirection: 'row', gap: 12 }}>
      <WalletAmountChip amount='10 000' onPress={() => undefined} />
      <WalletAmountChip amount='50 000' onPress={() => undefined} />
      <WalletAmountChip amount='100 000' onPress={() => undefined} />
    </View>
  ),
  Disabled: () => (
    <View style={{ padding: 16, flexDirection: 'row', gap: 12 }}>
      <WalletAmountChip amount='10 000' onPress={() => undefined} disabled />
      <WalletAmountChip amount='50 000' onPress={() => undefined} disabled />
      <WalletAmountChip amount='100 000' onPress={() => undefined} disabled />
    </View>
  ),
};

