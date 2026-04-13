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
  Default: () => (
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
  WithBadge: () => (
    <Host>
      <PaidServicesPromotionServiceRow
        row={{
          key: 'reels',
          title: 'Показы в Reels',
          priceLabel: '7 000 сум',
          description: 'Дополнительные показы в формате коротких видео — охват новой аудитории',
          badgeLabel: 'Новинка',
          enabled: false,
        }}
        onToggle={noop}
      />
    </Host>
  ),
  Enabled: () => (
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
};

const styles = StyleSheet.create({
  pad: {
    paddingHorizontal: 16,
    paddingTop: vs(12),
  },
});
