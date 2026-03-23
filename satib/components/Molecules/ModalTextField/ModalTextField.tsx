import React, { memo } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { ms, s, vs } from '@/utils/scale';

import type { ModalTextFieldProps } from './ModalTextField.types';

export const ModalTextField = memo(function ModalTextField({
  label,
  value,
  placeholder = '',
  onChangeText,
  multiline = false,
  numberOfLines = 1,
  maxLength,
  testID,
  inputProps,
}: ModalTextFieldProps) {
  const isTextArea = multiline || numberOfLines > 1;
  const inputValue = typeof value === 'string' ? value : '';
  // Counter is based only on entered value, never on placeholder.
  const currentLength = Array.from(inputValue).length;

  return (
    <View style={styles.field}>
      {label ? (
        <Typography  weight='regular' style={styles.label}>
          {label}
        </Typography>
      ) : null}

      <TextInput
        testID={testID}
        value={inputValue}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor='rgba(0,0,0,0.35)'
        multiline={isTextArea}
        numberOfLines={numberOfLines}
        maxLength={maxLength}
        textAlignVertical={isTextArea ? 'top' : 'center'}
        style={[styles.input, isTextArea && styles.textArea]}
        {...inputProps}
      />

      {typeof maxLength === 'number' ? (
        <View style={styles.counterContainer}>
        <Typography variant='caption' weight='light' style={styles.counter}>
          {`${currentLength}/${maxLength}`}
        </Typography>
        </View>
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({
  field: {
    gap: vs(8),
  },
  counterContainer: {
    position: 'absolute',
    right: s(14),
    bottom: vs(12),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  label: {
    color: '#232325',
    fontSize: ms(16),
    marginTop: vs(20),
    lineHeight: ms(18),
    fontWeight: 'regular',
  },
  input: {
    minHeight: vs(38),
    borderRadius: ms(10),
    paddingHorizontal: s(14),
    paddingVertical: 0,
    fontSize: ms(14),
    lineHeight: ms(16),
    color: '#232325',
    paddingBottom: vs(12),
    backgroundColor: '#F2F2F3',
  },
  textArea: {
    minHeight: vs(120),
    paddingVertical: vs(12),
  },
  counter: {
    color: 'rgba(0,0,0,0.35)',
    alignSelf: 'flex-end',
  },
});
