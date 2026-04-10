import React from 'react';
import { StyleSheet, View } from 'react-native';

import { AppStateSurface } from '@/components/Molecules/AppStateSurface';
import { s, vs } from '@/utils/scale';
import { uiLogInfo } from '@/core/logger';

import type { ModalStateProps } from './types';

const TITLE_BY_KIND = {
  empty: 'Ничего не найдено',
  error: 'Что-то пошло не так',
  loading: 'Загрузка...',
} as const;

export function ModalState({
  kind,
  title,
  description,
  retryLabel = 'Повторить',
  onRetry,
  testIDPrefix,
  logContext,
}: ModalStateProps) {
  const resolvedTitle = title ?? TITLE_BY_KIND[kind];

  React.useEffect(() => {
    uiLogInfo('lee.screen.state', {
      state: kind,
      screen: logContext?.screen ?? 'modal',
      reason: logContext?.reason,
      testIDPrefix,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kind]);

  const onRetryWithLog = React.useCallback(() => {
    uiLogInfo('lee.screen.action', {
      action: 'retry',
      screen: logContext?.screen ?? 'modal',
      reason: logContext?.reason,
      testIDPrefix,
    });
    onRetry?.();
  }, [logContext?.reason, logContext?.screen, onRetry, testIDPrefix]);

  return (
    <View style={styles.container}>
      <AppStateSurface
        status={kind}
        title={resolvedTitle}
        subtitle={description}
        loadingTestID={testIDPrefix ? `${testIDPrefix}-loading` : undefined}
        testID={testIDPrefix ? `${testIDPrefix}-${kind}-surface` : undefined}
        retryAction={
          kind === 'error' && onRetry
            ? {
                label: retryLabel,
                onPress: onRetryWithLog,
                testID: testIDPrefix ? `${testIDPrefix}-retry` : undefined,
                variant: 'secondary',
              }
            : undefined
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: vs(84),
    justifyContent: 'center',
    paddingHorizontal: s(8),
  },
});
