import React from 'react';
import { StyleSheet, View } from 'react-native';
import { vs } from 'react-native-size-matters';

import { CtaButton } from '@/components/Molecules/CtaButton';
import { IllustratedEmptyState } from '@/components/Organisms/IllustratedEmptyState';

type HomeGlobalEmptyStateProps = {
  onRetry?: () => void;
};

export function HomeGlobalEmptyState({ onRetry }: HomeGlobalEmptyStateProps) {
  return (
    <View style={styles.wrap} testID='home-global-empty-state'>
      <IllustratedEmptyState
        title='Пока пусто'
        subtitle='Новые объявления появятся позже'
        testID='home-empty-illustration'
      />
      <View style={styles.retryWrap}>
        <CtaButton label='Обновить' onPress={onRetry ?? (() => undefined)} />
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
