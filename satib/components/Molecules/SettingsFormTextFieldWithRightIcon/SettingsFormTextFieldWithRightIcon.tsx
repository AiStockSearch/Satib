import React, { memo } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { SymbolView } from 'expo-symbols';

import { Typography } from '@/components/Typography';
import { ms, s, vs } from '@/utils/scale';

import type { SettingsFormTextFieldWithRightIconProps } from './SettingsFormTextFieldWithRightIcon.types';

export const SettingsFormTextFieldWithRightIcon = memo(function SettingsFormTextFieldWithRightIcon({
  label,
  value,
  placeholder = '',
  onChangeText,
  editable = true,
  inputTestID,
  inputBackgroundColor = '#FFFFFF',
  inputTextColor = '#232325',
  placeholderTextColor = 'rgba(0,0,0,0.35)',
  autoCorrect = false,
  autoCapitalize = 'none',
  rightIcon,
  labelToRowGap = vs(8),
}: SettingsFormTextFieldWithRightIconProps) {
  return (
    <View style={[styles.field, { gap: labelToRowGap }]}>
      <Typography variant='caption' weight='light' style={styles.label}>
        {label}
      </Typography>

      <View style={styles.inputRow}>
        <TextInput
          testID={inputTestID}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={placeholderTextColor}
          editable={editable}
          autoCorrect={autoCorrect}
          autoCapitalize={autoCapitalize}
          style={[
            styles.input,
            {
              backgroundColor: inputBackgroundColor,
              color: inputTextColor,
              opacity: editable ? 1 : 0.9,
            },
          ]}
        />

        {rightIcon.name ? <View testID={rightIcon.testID} style={styles.rightIconWrap}>
          <SymbolView name={rightIcon.name} size={rightIcon.size} tintColor={rightIcon.tintColor} />
        </View> : null}
      </View>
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
  inputRow: {
    height: vs(50),
    backgroundColor: '#FFFFFF',
    borderRadius: ms(10),
    paddingHorizontal: s(14),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: s(10),
  },
  input: {
    flex: 1,
    paddingVertical: 0,
    margin: 0,
    fontSize: 16,
  },
  rightIconWrap: {
    width: s(18),
    alignItems: 'center',
    justifyContent: 'center',
  },
});

