import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { vs } from 'react-native-size-matters';
import { Typography } from '@/components/Typography';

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
      <Typography  weight='bold' style={styles.title} testID='home-block-loading-state-title'>
        Загрузка...
      </Typography>
      <ActivityIndicator size='small' color={color} />
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    marginBottom: vs(8),
  },
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: vs(16),
  },
});
