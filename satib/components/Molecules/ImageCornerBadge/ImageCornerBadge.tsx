import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';

import type { ImageCornerBadgeProps } from './ImageCornerBadge.types';

export const ImageCornerBadge = memo(function ImageCornerBadge({ label, color }: ImageCornerBadgeProps) {
  return (
    <View style={[styles.root, { backgroundColor: color }]}>
      <Typography variant='caption' weight='regular' style={styles.text}>
        {label}
      </Typography>
    </View>
  );
});

const styles = StyleSheet.create({
  root: {
    position: 'absolute',
    left: 6,
    top: 6,
    borderRadius: 4,
    backgroundColor: 'rgba(35, 35, 37, 0.5)',
    paddingHorizontal: 6,
    paddingVertical: 3,
  },
  text: { color: '#fff', fontSize: 10, lineHeight: 12 },
});
