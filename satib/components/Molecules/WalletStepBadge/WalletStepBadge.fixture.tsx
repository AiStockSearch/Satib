import React from 'react';
import { View } from 'react-native';

import { WalletStepBadge } from './WalletStepBadge';

export default {
  Step1: () => (
    <View style={{ padding: 16 }}>
      <WalletStepBadge step={1} />
    </View>
  ),
  Step2: () => (
    <View style={{ padding: 16 }}>
      <WalletStepBadge step={2} />
    </View>
  ),
  Step10: () => (
    <View style={{ padding: 16 }}>
      <WalletStepBadge step={10} />
    </View>
  ),
};

