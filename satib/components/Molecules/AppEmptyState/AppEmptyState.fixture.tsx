/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { Text } from 'react-native';

import { AppEmptyState } from './AppEmptyState';

export default {
  EmptyWithIcon: () => (
    <AppEmptyState title='Нет элементов' subtitle='Содержимое появится после обновления' icon='magnifyingglass' />
  ),
  EmptyWithIllustration: () => (
    <AppEmptyState
      title='Нет объявлений'
      subtitle='Попробуйте изменить фильтры'
      illustration={<Text testID='app-empty-illustration'>SVG</Text>}
    />
  ),
  ErrorWithAction: () => (
    <AppEmptyState
      mode='error'
      title='Не удалось загрузить'
      subtitle='Проверьте сеть и попробуйте снова'
      action={{ label: 'Повторить', onPress: () => undefined, testID: 'app-empty-retry' }}
    />
  ),
};
