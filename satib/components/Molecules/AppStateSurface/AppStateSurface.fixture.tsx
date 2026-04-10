/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { Text } from 'react-native';

import { AppStateSurface } from './AppStateSurface';

export default {
  Loading: () => <AppStateSurface status='loading' title='Загрузка...' subtitle='Подождите немного' />,
  Empty: () => <AppStateSurface status='empty' title='Пусто' subtitle='Ничего не найдено' />,
  Error: () => (
    <AppStateSurface
      status='error'
      title='Ошибка загрузки'
      subtitle='Проверьте подключение'
      retryAction={{ label: 'Повторить', onPress: () => undefined, testID: 'state-retry' }}
    />
  ),
  Content: () => (
    <AppStateSurface status='content'>
      <Text testID='state-content'>Content</Text>
    </AppStateSurface>
  ),
};

