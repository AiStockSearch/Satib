/* eslint-disable lingui/no-unlocalized-strings */
import { ThemeProvider } from '@shopify/restyle';
import React from 'react';
import { StyleSheet, View } from 'react-native';

import { appRestyleThemeLight } from '@/theme/restyleTheme';
import { vs } from '@/utils/scale';

import { PaidServicesPromotionServiceRow } from './PaidServicesPromotionServiceRow';

const noop = () => undefined;

function Host({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider theme={appRestyleThemeLight}>
      <View style={styles.pad}>{children}</View>
    </ThemeProvider>
  );
}

export default {
  DisabledOff: () => (
    <Host>
      <PaidServicesPromotionServiceRow
        row={{
          key: 'reels',
          title: 'Показы в Reels',
          priceLabel: '7 000 сум',
          description: 'Дополнительные показы в формате коротких видео — охват новой аудитории',
          enabled: false,
        }}
        onToggle={noop}
      />
    </Host>
  ),
  EnabledOn: () => (
    <Host>
      <PaidServicesPromotionServiceRow
        row={{
          key: 'reels',
          title: 'Показы в Reels',
          priceLabel: '7 000 сум',
          description: 'Дополнительные показы в формате коротких видео — охват новой аудитории',
          badgeLabel: 'Новинка',
          enabled: true,
        }}
        onToggle={noop}
      />
    </Host>
  ),
  TopServiceWithDays: () => (
    <Host>
      <PaidServicesPromotionServiceRow
        row={{
          key: 'top',
          title: 'Поднятие в топ',
          priceLabel: '3 дня',
          description: 'Объявление поднимается выше в выдаче и получает больше показов',
          badgeLabel: 'Активно',
          enabled: true,
        }}
        onToggle={noop}
      />
    </Host>
  ),
  TopServiceNoDaysSelected: () => (
    <Host>
      <PaidServicesPromotionServiceRow
        row={{
          key: 'top',
          title: 'Поднятие в топ',
          description: 'Выберите количество дней после включения услуги',
          enabled: true,
        }}
        onToggle={noop}
      />
    </Host>
  ),
  WithHintMessage: () => (
    <Host>
      <PaidServicesPromotionServiceRow
        row={{
          key: 'urgent',
          title: 'Срочное объявление',
          priceLabel: '4 000 сум',
          description: 'Бейдж «Срочно» в выдаче. Подсказка: комбинируйте с топом для максимального эффекта',
          enabled: false,
        }}
        onToggle={noop}
      />
    </Host>
  ),
};

const styles = StyleSheet.create({
  pad: {
    paddingHorizontal: 16,
    paddingTop: vs(12),
  },
});
