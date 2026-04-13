import React, { memo } from 'react';
import { StyleSheet } from 'react-native';

import { Typography } from '@/components/Typography';
import { View } from '@/components/Themed';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { s, vs } from '@/utils/scale';

export const FavoritesHeader = memo(function FavoritesHeader({ title }: { title: string }) {
  const scheme = useColorScheme();
  const text = Colors[scheme].text;

  return (
    <View style={styles.wrap}>
      <Typography variant='heading2' weight='bold' style={[styles.title, { color: text }]}>
        {title}
      </Typography>
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: s(12),
    paddingTop: vs(14),
    paddingBottom: vs(8),
    backgroundColor: 'transparent',
  },
  title: {
    textAlign: 'left',
  },
});
