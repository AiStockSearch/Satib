import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { ms, s, vs } from '@/utils/scale';

import { SvgXml } from 'react-native-svg';
import type { SettingsFormCheckboxRowProps } from './SettingsFormCheckboxRow.types';

const svg=`
<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M13.3333 3.33333L5.66667 11L2.66667 8" stroke="green" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`

export const SettingsFormCheckboxRow = memo(function SettingsFormCheckboxRow({
  label,
  checked,
  onToggle,
  testID,
  checkedColor = '#6EC684',
  borderColor = 'rgba(0,0,0,0.18)',
}: SettingsFormCheckboxRowProps) {
  return (
    <Pressable testID={testID} onPress={onToggle} accessibilityRole='checkbox' style={styles.row}>
      <View
        style={[
          styles.square,
          checked ? { backgroundColor: checkedColor, borderColor: checkedColor, } : { borderColor },
        ]}
      >
        {checked ? <View style={styles.squareChecked} >
          <SvgXml xml={svg} />
        </View> : null}
      </View>

      <Typography variant='span' weight='light' style={styles.label}>
        {label}
      </Typography>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  squareChecked: {
    width: s(16),
    height: s(16),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: ms(4),
    backgroundColor: '#fff',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(10),
    paddingVertical: vs(0),
  },
  square: {
    width: s(18),
    height: s(18),
    borderRadius: ms(4),
    backgroundColor: '#fff',
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    color: 'rgba(0,0,0,0.55)',
  },
});

