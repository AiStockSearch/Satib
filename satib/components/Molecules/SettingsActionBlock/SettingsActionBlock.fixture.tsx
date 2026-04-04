import React from 'react';
import { View } from 'react-native';

import { appRestyleThemeLight } from '@/theme/restyleTheme';

import { SettingsActionBlock } from './SettingsActionBlock';

export default {
  Default: () => (
    <View style={{ padding: 16 }}>
      <SettingsActionBlock
        id='demo'
        rows={[
          {
            id: 'profile',
            label: 'Профиль',
            value: 'Алишер',
            leftIcon: { ios: 'person.circle', android: 'person', web: 'person' },
            onPress: () => undefined,
          },
          {
            id: 'security',
            label: 'Безопасность',
            badgeCount: 2,
            leftIcon: { ios: 'lock.shield', android: 'security', web: 'security' },
            onPress: () => undefined,
          },
          {
            id: 'about',
            label: 'О приложении',
            leftIcon: { ios: 'info.circle', android: 'info', web: 'info' },
            onPress: () => undefined,
          },
        ]}
        backgroundColor='transparent'
        borderColor='transparent'
        separatorColor={appRestyleThemeLight.colors.settingsRowSeparator}
      />
    </View>
  ),
};

