/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { SettingsFormTextField } from './SettingsFormTextField';

export default {
  Default: () => (
    <SettingsFormTextField
      label='Имя'
      value='Иван'
      placeholder='Введите имя'
      onChangeText={() => undefined}
      testID='settings-form-text-field'
    />
  ),
  Disabled: () => (
    <SettingsFormTextField
      label='Email'
      value='test@example.com'
      placeholder='Введите email'
      onChangeText={() => undefined}
      editable={false}
      testID='settings-form-text-field-disabled'
    />
  ),
};
