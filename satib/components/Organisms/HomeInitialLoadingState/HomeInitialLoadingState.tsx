import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { vs } from 'react-native-size-matters';

type HomeInitialLoadingStateProps = {
  color: string;
};

export function HomeInitialLoadingState({ color }: HomeInitialLoadingStateProps) {
  return (
    <View style={styles.loaderWrap} testID='home-loading-state'>
      <ActivityIndicator size='large' color={color} />
    </View>
  );
}

const styles = StyleSheet.create({
  loaderWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: vs(24),
  },
});
