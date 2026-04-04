/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { SymbolView } from 'expo-symbols';

import { appRestyleThemeLight } from '@/theme/restyleTheme';

import { IllustratedEmptyState } from './IllustratedEmptyState';

const L = appRestyleThemeLight.colors;

export default {
  Default: () => (
    <IllustratedEmptyState
      title='Пусто'
      subtitle='Добавьте элементы, чтобы увидеть результат.'
      testID='illustrated-empty-default'
    />
  ),
  WithSymbol: () => (
    <IllustratedEmptyState
      title='Нет данных'
      subtitle='Иллюстрация передана через SymbolView.'
      illustration={
        <SymbolView
          name={{ ios: 'doc.text.magnifyingglass', android: 'find_in_page', web: 'find_in_page' }}
          size={28}
          tintColor='hsla(0, 0%, 0%, 0.45)'
        />
      }
      testID='illustrated-empty-symbol'
    />
  ),
  WithoutBackdrop: () => (
    <IllustratedEmptyState
      title='Без подложки'
      subtitle='Подходит для SVG-иллюстраций сложной формы.'
      illustration={
        <SymbolView
          name={{ ios: 'heart', android: 'favorite', web: 'favorite' }}
          size={30}
          tintColor={L.highlightPrimary}
        />
      }
      illustrationBackdrop={false}
      testID='illustrated-empty-no-backdrop'
    />
  ),
  LongText: () => (
    <IllustratedEmptyState
      title='Очень длинный заголовок empty-state для проверки переносов и визуального баланса в Cosmos'
      subtitle='Очень длинный подзаголовок с подробным пояснением: компонент должен корректно переносить строки, сохранять центрирование и не выходить за пределы контейнера даже на узких экранах.'
      testID='illustrated-empty-long'
    />
  ),
};
