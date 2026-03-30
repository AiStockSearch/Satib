import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { IllustratedEmptyState } from '@/components/Organisms/IllustratedEmptyState';
import { CtaButton } from '@/components/Molecules/CtaButton';
import { s, vs } from '@/utils/scale';
import { uiLogInfo } from '@/core/logger/uiLog';

import type { AdvertisementMyAdsListEmptyStateProps } from './AdvertisementMyAdsListEmptyState.types';

export const AdvertisementMyAdsListEmptyState = memo(function AdvertisementMyAdsListEmptyState({
  isLoading,
  errorText,
  onRetry,
}: AdvertisementMyAdsListEmptyStateProps) {
  React.useEffect(() => {
    if (isLoading) {
      uiLogInfo('lee.screen.state', { state: 'loading', screen: 'my_ads' });
      return;
    }
    if (errorText) {
      uiLogInfo('lee.screen.state', { state: 'error', screen: 'my_ads', reason: 'load_failed' });
      return;
    }
    uiLogInfo('lee.screen.state', { state: 'empty', screen: 'my_ads' });
  }, [errorText, isLoading]);

  if (isLoading) {
    return (
      <View style={styles.wrap} testID="advertisement-my-ads-loading">
        <IllustratedEmptyState title="Загрузка…" subtitle="Получаем ваши объявления" />
      </View>
    );
  }

  if (errorText) {
    return (
      <View style={styles.wrap} testID="advertisement-my-ads-error">
        <IllustratedEmptyState title="Не удалось загрузить" subtitle={errorText} />
        <View style={styles.ctaRow}>
          <CtaButton
            label="Повторить"
            onPress={() => {
              uiLogInfo('lee.screen.action', { action: 'retry', screen: 'my_ads' });
              onRetry();
            }}
            size="m"
          />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.wrap} testID="advertisement-my-ads-empty">
      <IllustratedEmptyState title="Пока нет объявлений" subtitle="Создайте объявление и оно появится здесь" />
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: s(16),
    paddingTop: vs(16),
  },
  ctaRow: {
    marginTop: vs(12),
    alignItems: 'center',
  },
});

