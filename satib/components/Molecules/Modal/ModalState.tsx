import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { ms, s, vs } from '@/utils/scale';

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
}: ModalStateProps) {
  const resolvedTitle = title ?? TITLE_BY_KIND[kind];

  return (
    <View style={styles.container}>
      {kind === 'loading' ? <ActivityIndicator testID={testIDPrefix ? `${testIDPrefix}-loading` : undefined} /> : null}
      <Typography style={styles.title}>{resolvedTitle}</Typography>
      {description ? <Typography style={styles.description}>{description}</Typography> : null}
      {kind === 'error' && onRetry ? (
        <Pressable
          style={styles.retryButton}
          onPress={onRetry}
          testID={testIDPrefix ? `${testIDPrefix}-retry` : undefined}
        >
          <Typography style={styles.retryText}>{retryLabel}</Typography>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: vs(84),
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: s(8),
  },
  title: {
    color: '#6a6d75',
    fontSize: ms(13),
    marginTop: vs(4),
  },
  description: {
    color: '#8b8f96',
    fontSize: ms(12),
    marginTop: vs(4),
    textAlign: 'center',
  },
  retryButton: {
    marginTop: vs(8),
    minHeight: vs(34),
    borderRadius: ms(10),
    backgroundColor: '#e3e3e3',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: s(12),
  },
  retryText: {
    color: '#2c2d34',
    fontSize: ms(13),
    fontWeight: '700',
  },
});
