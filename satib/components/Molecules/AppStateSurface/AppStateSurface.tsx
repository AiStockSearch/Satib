import React, { memo } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { AppEmptyState } from '@/components/Molecules/AppEmptyState';
import type { AppRestyleTheme } from '@/theme';

import type { AppStateSurfaceProps } from './AppStateSurface.types';

export const AppStateSurface = memo(function AppStateSurface({
  status,
  title,
  subtitle,
  loadingTestID,
  testID,
  children,
  retryAction,
  illustration,
}: AppStateSurfaceProps) {
  const { colors } = useTheme<AppRestyleTheme>();

  if (status === 'content') {
    return <>{children}</>;
  }

  if (status === 'loading') {
    return (
      <View style={styles.center} testID={testID ?? 'app-state-surface-loading'}>
        <ActivityIndicator color={colors.modalMetaMuted} testID={loadingTestID} />
        {title || subtitle ? <AppEmptyState mode='loading' title={title ?? ''} subtitle={subtitle ?? ''} /> : null}
      </View>
    );
  }

  if (status === 'error') {
    return (
      <AppEmptyState
        mode='error'
        title={title ?? ''}
        subtitle={subtitle ?? ''}
        action={retryAction}
        testID={testID ?? 'app-state-surface-error'}
        illustration={illustration}
      />
    );
  }

  return (
    <AppEmptyState
      mode='empty'
      title={title ?? ''}
      subtitle={subtitle ?? ''}
      action={retryAction}
      testID={testID ?? 'app-state-surface-empty'}
      illustration={illustration}
    />
  );
});

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

