import React from 'react';
import { View } from 'react-native';

import { AuthSegmentedTabs } from './AuthSegmentedTabs';

export default {
  LoginActive: () => (
    <View style={{ padding: 16 }}>
      <AuthSegmentedTabs
        activeId='login'
        leftLabel='Вход'
        rightLabel='Регистрация'
        onChange={() => undefined}
        testIDPrefix='cosmos-auth-tabs'
      />
    </View>
  ),
  RegisterActive: () => (
    <View style={{ padding: 16 }}>
      <AuthSegmentedTabs
        activeId='register'
        leftLabel='Вход'
        rightLabel='Регистрация'
        onChange={() => undefined}
        testIDPrefix='cosmos-auth-tabs'
      />
    </View>
  ),
};

