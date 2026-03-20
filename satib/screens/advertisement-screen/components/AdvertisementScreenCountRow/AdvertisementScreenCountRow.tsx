import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { SymbolView } from 'expo-symbols';

import { Typography } from '@/components/Typography';
import { s } from '@/utils/scale';

import type { AdvertisementScreenCountRowProps } from './AdvertisementScreenCountRow.types';

export const AdvertisementScreenCountRow = memo(function AdvertisementScreenCountRow({
  icon,
  value,
}: AdvertisementScreenCountRowProps) {
  return (
    <View style={styles.root}>
      <SymbolView name={icon as any} size={13} tintColor='rgba(0,0,0,0.38)' />
      <Typography variant='caption' weight='regular' style={styles.value}>
        {value}
      </Typography>
    </View>
  );
});

const styles = StyleSheet.create({
  root: { flexDirection: 'row', alignItems: 'center', gap: s(4) },
  value: { color: 'rgba(0,0,0,0.45)' },
});
