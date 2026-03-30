import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { vs } from 'react-native-size-matters';

type HomeRefreshOverlayProps = {
  color: string;
};

export function HomeRefreshOverlay({ color }: HomeRefreshOverlayProps) {
  return (
    <View style={styles.overlay} pointerEvents='none' testID='home-refresh-overlay'>
      <ActivityIndicator size='small' color={color} />
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: vs(64),
    right: 16,
    width: vs(28),
    height: vs(28),
    borderRadius: vs(14),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.92)',
  },
});
