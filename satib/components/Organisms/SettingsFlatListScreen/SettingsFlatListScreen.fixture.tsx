/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { Text } from 'react-native';

import { appRestyleThemeLight } from '@/theme/restyleTheme';

import { SettingsFlatListScreen } from './SettingsFlatListScreen';

const SCREEN_BG = appRestyleThemeLight.colors.settingsCardSurface;

const data = [{ id: '1', title: 'One' }, { id: '2', title: 'Two' }];

export default {
  Default: () => (
    <SettingsFlatListScreen
      screenBg={SCREEN_BG}
      headerTitle='Настройки'
      onPressBack={() => undefined}
      data={data}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <Text testID={`item-${item.id}`}>{item.title}</Text>}
      bottomInset={0}
      description='Описание экрана'
      separatorHeight={8}
      footerSpacerHeight={16}
    />
  ),
  WithCustomHeader: () => (
    <SettingsFlatListScreen
      screenBg={SCREEN_BG}
      headerTitle='Настройки'
      onPressBack={() => undefined}
      data={data}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <Text testID={`item-${item.id}`}>{item.title}</Text>}
      bottomInset={10}
      listHeaderComponent={<Text testID='custom-header'>Custom Header</Text>}
    />
  ),
};
