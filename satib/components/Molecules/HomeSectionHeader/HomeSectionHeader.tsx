import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';

import { s, vs } from '@/utils/scale';

export type HomeSectionHeaderProps = {
  title: string;
};

export const HomeSectionHeader = memo(function HomeSectionHeader({ title }: HomeSectionHeaderProps) {
  return (
    <View style={styles.wrap} testID='home-section-header'>
      <Typography weight='semibold' style={styles.title}>
        {title}
      </Typography>
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: {
    marginHorizontal: s(16),
    marginBottom: vs(20),
  },
  title: {
    fontFamily: 'Inter',
    fontSize: 18,
    lineHeight: 26,
    fontWeight: '600',
    color: '#232325',
  },
});

