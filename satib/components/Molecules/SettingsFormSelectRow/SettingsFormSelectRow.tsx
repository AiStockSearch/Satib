import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { SymbolView } from 'expo-symbols';

import { Typography } from '@/components/Typography';
import { ms, s, vs } from '@/utils/scale';

import type { SettingsFormSelectRowProps } from './SettingsFormSelectRow.types';

export const SettingsFormSelectRow = memo(function SettingsFormSelectRow({
  label,
  value,
  placeholder = '',
  onPress,
  testID,
  containerBackgroundColor = '#F2F2F2',
  valueTextColor = 'rgba(0,0,0,0.55)',
  chevronTintColor = 'rgba(0,0,0,0.45)',
  labelMarginBottom = 0,
  chevronName = { ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' },
  chevronSize = 16,
  chevronRotateDeg = '90deg',
}: SettingsFormSelectRowProps) {
  return (
    <View style={styles.field}>
      <Typography variant='caption' weight='light' style={[styles.label, { marginBottom: labelMarginBottom }]}>
        {label}
      </Typography>

      <Pressable testID={testID} onPress={onPress} accessibilityRole='button' style={[styles.selectRow, { backgroundColor: containerBackgroundColor }]}>
        <Typography variant='span' weight='light' style={[styles.valueText, { color: valueTextColor }]} numberOfLines={1}>
          {value || placeholder}
        </Typography>

        <View style={styles.chevronWrap}>
          <SymbolView
            name={chevronName}
            size={chevronSize}
            tintColor={chevronTintColor}
            style={{ transform: [{ rotate: chevronRotateDeg }] }}
          />
        </View>
      </Pressable>
    </View>
  );
});

const styles = StyleSheet.create({
  field: {
    gap: vs(8),
  },
  label: {
    color: 'rgba(0,0,0,0.45)',
  },
  selectRow: {
    height: vs(50),
    borderRadius: ms(10),
    paddingHorizontal: s(14),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  valueText: {
    flex: 1,
    marginRight: s(12),
  },
  chevronWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

