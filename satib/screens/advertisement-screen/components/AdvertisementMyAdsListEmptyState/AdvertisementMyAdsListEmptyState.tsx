import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppEmptyState } from '@/components/Molecules/AppEmptyState';
import { CtaButton } from '@/components/Molecules/CtaButton';
import { s, vs } from '@/utils/scale';
import { uiLogInfo } from '@/core/logger';

import type { AdvertisementMyAdsListEmptyStateProps } from './AdvertisementMyAdsListEmptyState.types';

export const AdvertisementMyAdsListEmptyState = memo(function AdvertisementMyAdsListEmptyState({
  copy,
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
        <AppEmptyState mode='loading' title={copy.loadingTitle} subtitle={copy.loadingSubtitle} />
      </View>
    );
  }

  if (errorText) {
    return (
      <View style={styles.wrap} testID="advertisement-my-ads-error">
        <AppEmptyState mode='error' title={copy.errorTitle} subtitle={errorText} />
        <View style={styles.ctaRow}>
          <CtaButton
            label={copy.retryLabel}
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
      <AppEmptyState mode='empty' title={copy.emptyTitle} subtitle={copy.emptySubtitle} />
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: {
    height: '50%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  ctaRow: {
    marginTop: vs(12),
    alignItems: 'center',
  },
});

