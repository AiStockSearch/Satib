import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { vs } from 'react-native-size-matters';

import { CtaButton } from '@/components/Molecules/CtaButton';
import type { CtaButtonVariant } from '@/components/Molecules/CtaButton/CtaButton.types';
import { IllustratedEmptyState } from '@/components/Organisms/IllustratedEmptyState';
import { uiLogInfo } from '@/core/logger';
import type { AppRestyleTheme } from '@/theme';

type HomeGlobalEmptyStateProps = {
  onRetry?: () => void;
  title: string;
  subtitle: string;
  actionLabel?: string;
  actionVariant?: CtaButtonVariant;
  actionTestID?: string;
  /** Поле `screen` в структурированных логах (`lee.screen.*`). По умолчанию `home`. */
  uiLogScreen?: string;
  /** Поле `reason` в логе монтирования пустого состояния. По умолчанию `all_blocks_empty`. */
  uiLogReason?: string;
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
  uiLogScreen = 'home',
  uiLogReason = 'all_blocks_empty',
  backAction,
}: HomeGlobalEmptyStateProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        wrap: {
          flex: 1,
          justifyContent: 'center',
          paddingHorizontal: 16,
          backgroundColor: theme.colors.backgroundRegular,
        },
        retryWrap: {
          marginTop: vs(16),
        },
      }),
    [theme.colors.backgroundRegular],
  );

  React.useEffect(() => {
    uiLogInfo('lee.screen.state', { state: 'empty', screen: uiLogScreen, reason: uiLogReason });
  }, [uiLogReason, uiLogScreen]);

  const onRetryWithLog = React.useCallback(() => {
    uiLogInfo('lee.screen.action', { action: 'retry', screen: uiLogScreen });
    (onRetry ?? (() => undefined))();
  }, [onRetry, uiLogScreen]);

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
