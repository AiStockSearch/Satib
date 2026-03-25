import React from 'react';
import { View } from 'react-native';

import { AuthResendTimerChip } from './AuthResendTimerChip';

export default {
  Default: () => (
    <View style={{ padding: 16, alignItems: 'center' }}>
      <AuthResendTimerChip label='00:59' testID='cosmos-auth-resend-timer' />
    </View>
  ),
  Zero: () => (
    <View style={{ padding: 16, alignItems: 'center' }}>
      <AuthResendTimerChip label='00:00' testID='cosmos-auth-resend-timer' />
    </View>
  ),
};

