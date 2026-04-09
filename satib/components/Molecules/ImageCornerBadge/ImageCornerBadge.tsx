import React, { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';

import type { ImageCornerBadgeProps } from './ImageCornerBadge.types';

export const ImageCornerBadge = memo(function ImageCornerBadge({ label, color }: ImageCornerBadgeProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        root: {
          position: 'absolute',
          left: 6,
          top: 6,
          borderRadius: 4,
          paddingHorizontal: 6,
          paddingVertical: 3,
        },
        text: {
          color: theme.colors.advertisementHeaderCartBadgeLabel,
          fontSize: 10,
          lineHeight: 12,
        },
      }),
    [theme.colors.advertisementThumbBadgeText]
  );

  return (
    <View style={[styles.root, { backgroundColor: color }]}>
      <Typography variant='caption' weight='semibold' style={styles.text}>
        {label}
      </Typography>
    </View>
  );
});
