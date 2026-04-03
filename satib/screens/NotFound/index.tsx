import { useTheme } from '@shopify/restyle';
import React, { useMemo } from 'react';

import { NotFoundScreen } from './NotFound.connected';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import type { AppRestyleTheme } from '@/theme/restyleTheme';

function LoadingOverlay() {
  const { colors } = useTheme<AppRestyleTheme>();
  const themed = useMemo(
    () => StyleSheet.create({ root: { backgroundColor: colors.modalWrapperOverlayScrim } }),
    [colors.modalWrapperOverlayScrim]
  );
  return (
    <View style={[styles.loadingIndicator, themed.root]} testID='loading-indicator'>
      <ActivityIndicator size='large' color='white' />
    </View>
  );
}

export const WrapperNotFoundScreen = ({ children, error, loading }: { children?: React.ReactNode, error?: Error, loading?: boolean }) => {
  try {
    if (error) return <NotFoundScreen />;

    return (
      <View style={StyleSheet.absoluteFill}>
        {children ?? <View style={StyleSheet.absoluteFill} />}
        {loading && <LoadingOverlay />}
      </View>
    );
  } catch (error: any) {
    return <NotFoundScreen errorMessage={error.message} />;
  }
};

export { NotFoundScreen };

const styles = StyleSheet.create({
  loadingIndicator: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
});