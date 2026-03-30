import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { vs } from 'react-native-size-matters';

type HomeBlockLoadingStateProps = {
  testID: string;
  color: string;
};

export function HomeBlockLoadingState({ testID, color }: HomeBlockLoadingStateProps) {
  return (
    <View style={styles.wrap} testID={testID}>
      <ActivityIndicator size='small' color={color} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: vs(16),
  },
});
