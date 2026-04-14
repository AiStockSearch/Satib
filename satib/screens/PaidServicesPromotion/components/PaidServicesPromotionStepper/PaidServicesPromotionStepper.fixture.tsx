/* eslint-disable lingui/no-unlocalized-strings */
import { ThemeProvider } from '@shopify/restyle';
import type { ReactNode } from 'react';
import { View } from 'react-native';

import { appRestyleThemeLight } from '@/theme/restyleTheme';

import { PaidServicesPromotionStepper } from './PaidServicesPromotionStepper';

function Host({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider theme={appRestyleThemeLight}>
      <View>{children}</View>
    </ThemeProvider>
  );
}

export default {
  StepActive: () => (
    <Host>
      <PaidServicesPromotionStepper step1Subtitle='Шаг 1: Выберите вид продвижения' />
    </Host>
  ),
  LongSubtitle: () => (
    <Host>
      <PaidServicesPromotionStepper step1Subtitle='Шаг 1: Выберите подходящий формат продвижения и внимательно проверьте параметры перед продолжением' />
    </Host>
  ),
};
