import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { ms, s, vs } from '@/utils/scale';

type HowToOrderHeaderProps = {
  title: string;
  onPressBack: () => void;
};

export function HowToOrderHeader({ title, onPressBack }: HowToOrderHeaderProps) {
  return (
    <View style={styles.topBlock}>
      <Pressable onPress={onPressBack} style={styles.backButton} accessibilityRole='button' testID='how-to-order-back-button'>
        <Typography variant='button' family='inter' weight='medium' style={styles.backArrow}>
          {'<'}
        </Typography>
      </Pressable>

      <Typography variant='h1' family='inter' weight='semibold' style={styles.pageTitle}>
        {title}
      </Typography>
    </View>
  );
}

const styles = StyleSheet.create({
  topBlock: {
    paddingHorizontal: s(16),
  },
  backButton: {
    width: s(40),
    height: vs(40),
    borderRadius: ms(5),
    backgroundColor: '#f2f6f9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backArrow: {
    color: '#232325',
    marginTop: vs(-1),
  },
  pageTitle: {
    marginTop: vs(24),
    color: '#232325',
  },
});
