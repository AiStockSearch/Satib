import React, { useState } from 'react';
import { View } from 'react-native';

import { Otp6Input } from './Otp6Input';

function Wrapper({ initialValue = '', disabled = false }: { initialValue?: string; disabled?: boolean }) {
  const [value, setValue] = useState(initialValue);

  return (
    <View style={{ padding: 16 }}>
      <Otp6Input value={value} onChange={setValue} disabled={disabled} testIDPrefix='cosmos-otp6' />
    </View>
  );
}

export default {
  Empty: () => <Wrapper />,
  Filled: () => <Wrapper initialValue='123456' />,
  Disabled: () => <Wrapper initialValue='12' disabled />,
};

