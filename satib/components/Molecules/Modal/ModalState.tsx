import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';
import { uiLogInfo } from '@/core/logger/uiLog';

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
  const theme = useTheme<AppRestyleTheme>();
  const styles = React.useMemo(
    () =>
      StyleSheet.create({
        container: {
          minHeight: vs(84),
          alignItems: 'center',
          justifyContent: 'center',
          paddingHorizontal: s(8),
        },
        title: {
          color: theme.colors.modalListSectionLabel,
          fontSize: ms(13),
          marginTop: vs(4),
        },
        description: {
          color: theme.colors.modalMetaMuted,
          fontSize: ms(12),
          marginTop: vs(4),
          textAlign: 'center',
        },
        retryButton: {
          marginTop: vs(8),
          minHeight: vs(34),
          borderRadius: ms(10),
          backgroundColor: theme.colors.modalRowPressedBg,
          alignItems: 'center',
          justifyContent: 'center',
          paddingHorizontal: s(12),
        },
        retryText: {
          color: theme.colors.modalBodyText,
          fontSize: ms(13),
          fontWeight: '700',
        },
      }),
    [theme.colors],
  );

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
      {kind === 'loading' ? <ActivityIndicator testID={testIDPrefix ? `${testIDPrefix}-loading` : undefined} /> : null}
      <Typography style={styles.title}>{resolvedTitle}</Typography>
      {description ? <Typography style={styles.description}>{description}</Typography> : null}
      {kind === 'error' && onRetry ? (
        <Pressable
          style={styles.retryButton}
          onPress={onRetryWithLog}
          testID={testIDPrefix ? `${testIDPrefix}-retry` : undefined}
        >
          <Typography style={styles.retryText}>{retryLabel}</Typography>
        </Pressable>
      ) : null}
    </View>
  );
}
