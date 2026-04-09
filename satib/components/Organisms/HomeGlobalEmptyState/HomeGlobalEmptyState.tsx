import React from 'react';
import { StyleSheet, View } from 'react-native';
import { vs } from 'react-native-size-matters';

import { CtaButton } from '@/components/Molecules/CtaButton';
import type { CtaButtonVariant } from '@/components/Molecules/CtaButton/CtaButton.types';
import { IllustratedEmptyState } from '@/components/Organisms/IllustratedEmptyState';
import { uiLogInfo } from '@/core/logger';
import { HOME_HEADER_CHROME_BG } from '@/constants/homeHeaderChrome';

type HomeGlobalEmptyStateProps = {
  onRetry?: () => void;
  title: string;
  subtitle: string;
  actionLabel?: string;
  actionVariant?: CtaButtonVariant;
  actionTestID?: string;
  backAction?: {
    label: string;
    onPress: () => void;
    testID?: string;
  };
};

export function HomeGlobalEmptyState({
  onRetry,
  title,
  subtitle,
  actionLabel = 'Обновить',
  actionVariant = 'primarySolid',
  actionTestID = 'home-empty-retry-button',
  backAction,
}: HomeGlobalEmptyStateProps) {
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
        <CtaButton testID={actionTestID} label={actionLabel} onPress={onRetryWithLog} variant={actionVariant} fullWidth />
        {backAction ? (
          <CtaButton
            testID={backAction.testID ?? 'home-empty-back-button'}
            label={backAction.label}
            onPress={backAction.onPress}
            variant='linkPrimary'
            fullWidth
          />
        ) : null}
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
