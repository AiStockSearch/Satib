import React, { memo } from 'react';
import { StyleSheet } from 'react-native';

import { Typography } from '@/components/Typography';
import { View } from '@/components/Themed';

export type HomeSectionHeaderProps = {
  title: string;
};

export const HomeSectionHeader = memo(function HomeSectionHeader({ title }: HomeSectionHeaderProps) {
  return (
    <View style={styles.wrap} testID='home-section-header' lightColor='white' darkColor='hsla(0, 0%, 100%, 0.06)'>
      <Typography variant='t' weight='semibold'>
        {title}
      </Typography>
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: {
    marginHorizontal: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 14,
    justifyContent: 'flex-start',
  },
});

