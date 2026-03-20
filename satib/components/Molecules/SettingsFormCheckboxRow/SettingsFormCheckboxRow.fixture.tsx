/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { SettingsFormCheckboxRow } from './SettingsFormCheckboxRow';

export default {
  Checked: () => (
    <SettingsFormCheckboxRow
      label='Получать уведомления'
      checked
      onToggle={() => undefined}
      testID='settings-checkbox-checked'
    />
  ),
  Unchecked: () => (
    <SettingsFormCheckboxRow
      label='Получать уведомления'
      checked={false}
      onToggle={() => undefined}
      testID='settings-checkbox-unchecked'
    />
  ),
};
