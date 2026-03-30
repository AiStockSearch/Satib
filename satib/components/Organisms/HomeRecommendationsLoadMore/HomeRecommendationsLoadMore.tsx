import React from 'react';
import { StyleSheet, View } from 'react-native';
import { vs } from 'react-native-size-matters';

import { CtaButton } from '@/components/Molecules/CtaButton';

type HomeRecommendationsLoadMoreProps = {
  visible: boolean;
  onPress?: () => void;
};

export function HomeRecommendationsLoadMore({ visible, onPress }: HomeRecommendationsLoadMoreProps) {
  if (!visible) return null;

  return (
    <View style={styles.wrap}>
      <CtaButton
        label='Показать еще'
        variant='secondary'
        onPress={onPress ?? (() => undefined)}
        testID='home-recommendations-load-more'
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: 16,
    paddingTop: vs(8),
  },
});
