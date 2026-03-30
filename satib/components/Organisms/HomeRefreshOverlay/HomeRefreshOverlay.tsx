import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { vs } from '@/utils/scale';
import { useTheme } from '@shopify/restyle';
import { AppRestyleTheme } from '@/theme';

export function HomeRefreshOverlay() {
  const { colors } = useTheme<AppRestyleTheme>();
  return (
    <View style={[styles.overlay,{backgroundColor: colors.backgroundRegular,
    borderWidth: 1,
    borderColor: colors.backgroundSubdued
     }]} pointerEvents='none' testID='home-refresh-overlay'>
      <ActivityIndicator size='small' color={colors.foregroundRegular} />
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: vs(64),
    width: vs(28),
    height: vs(28),
    borderRadius: vs(14),
    alignItems: 'center',
    justifyContent: 'center',
  },
});
