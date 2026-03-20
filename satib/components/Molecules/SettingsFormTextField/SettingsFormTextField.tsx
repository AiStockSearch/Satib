import React, { memo } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { ms, s, vs } from '@/utils/scale';

import type { SettingsFormTextFieldProps } from './SettingsFormTextField.types';

export const SettingsFormTextField = memo(function SettingsFormTextField({
  label,
  value,
  placeholder = '',
  onChangeText,
  editable = true,
  testID,
  inputBackgroundColor = '#FFFFFF',
  inputTextColor = '#232325',
  placeholderTextColor = 'rgba(0,0,0,0.35)',
  autoCapitalize = 'none',
  labelMarginBottom = 0,
}: SettingsFormTextFieldProps) {
  return (
    <View style={styles.field}>
      <Typography variant='caption' weight='light' style={[styles.label]}>
        {label}
      </Typography>

      <TextInput
        testID={testID}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={placeholderTextColor}
        editable={editable}
        autoCorrect={false}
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
  input: {
    height: vs(50),
    borderRadius: ms(10),
    paddingHorizontal: s(14),
    fontSize: 16,
    paddingVertical: 0,
  },
});

