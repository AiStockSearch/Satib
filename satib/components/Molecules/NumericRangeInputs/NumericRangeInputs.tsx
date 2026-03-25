import React, { memo } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { s, vs } from '@/utils/scale';

type NumericRangeInputsProps = {
  minTestID: string;
  maxTestID: string;
  minValue: string;
  maxValue: string;
  minPlaceholder: string;
  maxPlaceholder: string;
  onSetMin: (value: string) => void;
  onSetMax: (value: string) => void;
};

export const NumericRangeInputs = memo(function NumericRangeInputs({
  minTestID,
  maxTestID,
  minValue,
  maxValue,
  minPlaceholder,
  maxPlaceholder,
  onSetMin,
  onSetMax,
}: NumericRangeInputsProps) {
  return (
    <View style={styles.row}>
      <TextInput
        testID={minTestID}
        value={minValue}
        onChangeText={onSetMin}
        keyboardType='numeric'
        placeholder={minPlaceholder}
        placeholderTextColor='hsla(0, 0%, 0%, 0.35)'
        style={styles.input}
      />
      <TextInput
        testID={maxTestID}
        value={maxValue}
        onChangeText={onSetMax}
        keyboardType='numeric'
        placeholder={maxPlaceholder}
        placeholderTextColor='hsla(0, 0%, 0%, 0.35)'
        style={styles.input}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: s(8) },
  input: {
    flex: 1,
    minHeight: vs(32),
    backgroundColor: 'white',
    borderRadius: s(10),
    paddingHorizontal: s(12),
    fontSize: 14,
    lineHeight: 16,
    fontWeight: '600',
    color: 'rgb(31,31,31)',
  },
});

