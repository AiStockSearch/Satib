import React from 'react';
import { View } from 'react-native';

import { getPhoneCountry } from '@/utils/phone';
import { PhoneField } from './PhoneField';

export default {
  EmptyUZ: () => (
    <View style={{ padding: 16 }}>
      <PhoneField
        label='Номер телефона'
        country={getPhoneCountry('uz')}
        digits=''
        onChangeDigits={() => undefined}
        onPressCountry={() => undefined}
        testIDPrefix='cosmos-phone-field'
      />
    </View>
  ),
  FilledRU: () => (
    <View style={{ padding: 16 }}>
      <PhoneField
        label='Номер телефона'
        country={getPhoneCountry('ru')}
        digits='9991234567'
        onChangeDigits={() => undefined}
        onPressCountry={() => undefined}
        testIDPrefix='cosmos-phone-field'
      />
    </View>
  ),
  Error: () => (
    <View style={{ padding: 16 }}>
      <PhoneField
        label='Номер телефона'
        country={getPhoneCountry('uz')}
        digits='901234567'
        onChangeDigits={() => undefined}
        onPressCountry={() => undefined}
        errorMessage='Номер телефона не зарегистрирован'
        testIDPrefix='cosmos-phone-field'
      />
    </View>
  ),
};

