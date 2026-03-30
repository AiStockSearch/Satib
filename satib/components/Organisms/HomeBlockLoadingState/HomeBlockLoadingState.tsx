import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { vs } from 'react-native-size-matters';

type HomeBlockLoadingStateProps = {
  testID: string;
  color: string;
  /** Если задано, задает точную высоту (без padding), чтобы соседние элементы не "прыгали". */
  height?: number;
  minHeight?: number;
};

export function HomeBlockLoadingState({ testID, color, height, minHeight }: HomeBlockLoadingStateProps) {
  const wrapStyle =
    height != null
      ? [styles.wrap, { height, paddingVertical: 0 }]
      : [styles.wrap, minHeight != null ? { minHeight } : undefined];

  return (
    <View style={wrapStyle} testID={testID}>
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
