import React from 'react';

import { NotFoundScreen } from './NotFound.connected';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

export const WrapperNotFoundScreen = ({ children, error, loading }: { children?: React.ReactNode, error?: Error, loading?: boolean }) => {
  try {
    if (error) return <NotFoundScreen />;

    return (
      <View style={StyleSheet.absoluteFill}>
        {children ?? <View style={StyleSheet.absoluteFill} />}
        {loading && <View
          style={styles.loadingIndicator}
          testID='loading-indicator'
        >
          <ActivityIndicator size='large' color='white' />
        </View>}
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
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
});