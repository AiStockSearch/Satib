import React from 'react';
import { StyleSheet, View } from 'react-native';
import { vs } from 'react-native-size-matters';

import { CtaButton } from '@/components/Molecules/CtaButton';
import { IllustratedEmptyState } from '@/components/Organisms/IllustratedEmptyState';
import { uiLogInfo } from '@/core/logger';
import { HOME_HEADER_CHROME_BG } from '@/screens/Home/constants/homeChrome';
  
type HomeGlobalEmptyStateProps = {
  onRetry?: () => void;
  title: string;
  subtitle: string;
};

export function HomeGlobalEmptyState({ onRetry, title, subtitle }: HomeGlobalEmptyStateProps) {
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
        title={title}
        subtitle={subtitle}
        testID='home-empty-illustration'
      />
      <View style={styles.retryWrap}>
        <CtaButton testID='home-empty-retry-button' label='Обновить' onPress={onRetryWithLog} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 16,
    backgroundColor: HOME_HEADER_CHROME_BG,
  },
  retryWrap: {
    marginTop: vs(16),
  },
});
