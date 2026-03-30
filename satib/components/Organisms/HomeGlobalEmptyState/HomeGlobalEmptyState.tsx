import React from 'react';
import { StyleSheet, View } from 'react-native';
import { vs } from 'react-native-size-matters';

import { CtaButton } from '@/components/Molecules/CtaButton';
import { IllustratedEmptyState } from '@/components/Organisms/IllustratedEmptyState';
import { uiLogInfo } from '@/core/logger/uiLog';
  
type HomeGlobalEmptyStateProps = {
  onRetry?: () => void;
};

export function HomeGlobalEmptyState({ onRetry }: HomeGlobalEmptyStateProps) {
  React.useEffect(() => {
    uiLogInfo('lee.screen.state', { state: 'empty', screen: 'home', reason: 'all_blocks_empty' });
  }, []);

  const onRetryWithLog = React.useCallback(() => {
    uiLogInfo('lee.screen.action', { action: 'retry', screen: 'home' });
    (onRetry ?? (() => undefined))();
  }, [onRetry]);

  return (
    <View style={styles.wrap} testID='home-global-empty-state'>
      <IllustratedEmptyState
        title={'Добавьте объявление'}
        subtitle={'Новые объявления появятся позже в этом разделе после модерации и утверждения'}
        testID='home-empty-illustration'
      />
      <View style={styles.retryWrap}>
        <CtaButton label='Обновить' onPress={onRetryWithLog} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  retryWrap: {
    marginTop: vs(16),
  },
});
