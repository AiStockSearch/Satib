/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { SettingsFormSelectRow } from './SettingsFormSelectRow';

export default {
  WithValue: () => (
    <SettingsFormSelectRow
      label='Город'
      value='Алматы'
      onPress={() => undefined}
      testID='settings-select-city'
    />
  ),
  WithPlaceholder: () => (
    <SettingsFormSelectRow
      label='Город'
      value=''
      placeholder='Выберите город'
      onPress={() => undefined}
      testID='settings-select-placeholder'
    />
  ),
};
