import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { ms, s, vs } from '@/utils/scale';

import type { SymbolStatInlineProps } from './SymbolStatInline.types';
import { SvgXml } from 'react-native-svg';

export const SymbolStatInline = memo(function SymbolStatInline({ icon, value }: SymbolStatInlineProps) {
  return (
    <View style={styles.root}>
      <SvgXml xml={icon} width={18} height={18} />
      <Typography variant='caption' weight='regular' style={styles.value}>
        {value}
      </Typography>
    </View>
  );
});

const styles = StyleSheet.create({
  root: { flexDirection: 'row', alignItems: 'center', gap: s(2) },
  value: {
    color: 'rgba(0,0,0,0.45)',
    fontFamily: 'Inter',
    fontWeight: 'regular',
    fontSize: ms(12),
    lineHeight: vs(14),
  },
});
