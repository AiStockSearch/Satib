/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { SettingsFormTextFieldWithRightIcon } from './SettingsFormTextFieldWithRightIcon';

export default {
  Default: () => (
    <SettingsFormTextFieldWithRightIcon
      label='Пароль'
      value='secret'
      onChangeText={() => undefined}
      inputTestID='password-input'
      rightIcon={{
        testID: 'password-icon',
        name: 'eye',
        size: 16,
        tintColor: '#000',
      }}
    />
  ),
  WithoutIcon: () => (
    <SettingsFormTextFieldWithRightIcon
      label='Пароль'
      value=''
      placeholder='Введите пароль'
      onChangeText={() => undefined}
      inputTestID='password-no-icon-input'
      rightIcon={{
        name: '',
        size: 16,
        tintColor: '#000',
      }}
    />
  ),
};
