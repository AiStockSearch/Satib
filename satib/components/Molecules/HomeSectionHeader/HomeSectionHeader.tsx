import React, { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';

import { s, vs } from '@/utils/scale';

export type HomeSectionHeaderProps = {
  title: string;
};

export const HomeSectionHeader = memo(function HomeSectionHeader({ title }: HomeSectionHeaderProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        wrap: {
          marginHorizontal: s(16),
          marginBottom: vs(20),
        },
        title: {
          fontFamily: 'Inter',
          fontSize: 18,
          lineHeight: 26,
          fontWeight: '600',
          color: theme.colors.foregroundRegular,
        },
      }),
    [theme.colors.foregroundRegular],
  );

  return (
    <View style={styles.wrap} testID='home-section-header'>
      <Typography weight='semibold' style={styles.title}>
        {title}
      </Typography>
    </View>
  );
});

