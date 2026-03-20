/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { SettingsDescriptionText } from './SettingsDescriptionText';

export default {
  Default: () => (
    <SettingsDescriptionText text='Описание профиля' testID='settings-description-default' />
  ),
  CustomColorAndVariant: () => (
    <SettingsDescriptionText
      text='Кастомное описание'
      testID='settings-description-custom'
      color='#333333'
      variant='span'
      weight='medium'
    />
  ),
};
