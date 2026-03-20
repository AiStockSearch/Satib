/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { SettingsActionBlock } from './SettingsActionBlock';

export default {
  Default: () => (
    <SettingsActionBlock
      id='profile'
      rows={[
        { id: 'profile-edit', label: 'Редактировать профиль', onPress: () => undefined },
        { id: 'profile-password', label: 'Сменить пароль', onPress: () => undefined },
      ]}
      backgroundColor='#fff'
      borderColor='rgba(0,0,0,0.08)'
      separatorColor='rgba(0,0,0,0.08)'
    />
  ),
  Empty: () => (
    <SettingsActionBlock
      id='empty'
      rows={[]}
      backgroundColor='#fff'
      borderColor='rgba(0,0,0,0.08)'
      separatorColor='rgba(0,0,0,0.08)'
    />
  ),
};
