/* eslint-disable lingui/no-unlocalized-strings */
import { ThemeProvider } from '@shopify/restyle';
import type { ReactNode } from 'react';
import { View } from 'react-native';

import { appRestyleThemeLight } from '@/theme/restyleTheme';

import { TopDaysModal } from './TopDaysModal';

const baseOptions = [
  { days: 3, durationLabel: '3 дня', costCaptionLabel: 'Стоимость 1-го дня', priceLabel: '700 сум' },
  { days: 7, durationLabel: '7 дней', costCaptionLabel: 'Стоимость 1-го дня', priceLabel: '500 сум' },
];

const longOptions = [
  ...baseOptions,
  { days: 10, durationLabel: '10 дней', costCaptionLabel: 'Стоимость 1-го дня', priceLabel: '420 сум' },
  { days: 14, durationLabel: '14 дней', costCaptionLabel: 'Стоимость 1-го дня', priceLabel: '390 сум' },
  { days: 21, durationLabel: '21 день', costCaptionLabel: 'Стоимость 1-го дня', priceLabel: '350 сум' },
  { days: 30, durationLabel: '30 дней', costCaptionLabel: 'Стоимость 1-го дня', priceLabel: '300 сум' },
];

function Host({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider theme={appRestyleThemeLight}>
      <View>{children}</View>
    </ThemeProvider>
  );
}

const noop = () => undefined;

export default {
  OpenSelected3Days: () => (
    <Host>
      <TopDaysModal
        visible
        title='Выберите количество дней в топе'
        closeLabel='Закрыть'
        options={baseOptions}
        selected={3}
        onPick={noop}
        onClose={noop}
      />
    </Host>
  ),
  OpenSelected7Days: () => (
    <Host>
      <TopDaysModal
        visible
        title='Выберите количество дней в топе'
        closeLabel='Закрыть'
        options={baseOptions}
        selected={7}
        onPick={noop}
        onClose={noop}
      />
    </Host>
  ),
  OpenLongOptionsList: () => (
    <Host>
      <TopDaysModal
        visible
        title='Выберите количество дней в топе'
        closeLabel='Закрыть'
        options={longOptions}
        selected={14}
        onPick={noop}
        onClose={noop}
      />
    </Host>
  ),
  OpenNoSelected: () => (
    <Host>
      <TopDaysModal
        visible
        title='Выберите количество дней в топе'
        closeLabel='Закрыть'
        options={baseOptions}
        onPick={noop}
        onClose={noop}
      />
    </Host>
  ),
};
