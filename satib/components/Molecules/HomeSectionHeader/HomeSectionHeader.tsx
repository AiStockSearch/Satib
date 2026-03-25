import React, { memo } from 'react';
import { StyleSheet,View } from 'react-native';

import { Typography } from '@/components/Typography';

export type HomeSectionHeaderProps = {
  title: string;
};

export const HomeSectionHeader = memo(function HomeSectionHeader({ title }: HomeSectionHeaderProps) {
  return (
    <View style={styles.wrap} testID='home-section-header' >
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

