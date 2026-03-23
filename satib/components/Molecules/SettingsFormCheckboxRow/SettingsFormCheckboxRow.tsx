import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { SymbolView } from 'expo-symbols';

import { Typography } from '@/components/Typography';
import { ms, s, vs } from '@/utils/scale';

import type { SettingsFormCheckboxRowProps } from './SettingsFormCheckboxRow.types';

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
        {checked ? <SymbolView name='checkmark.square.fill' size={16} tintColor='#fff' /> : null}
      </View>

      <Typography variant='span' weight='light' style={styles.label}>
        {label}
      </Typography>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(10),
    paddingVertical: vs(2),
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

