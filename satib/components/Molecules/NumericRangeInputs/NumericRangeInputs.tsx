import React, { memo, useMemo } from 'react';
import { useTheme } from '@shopify/restyle';
import { StyleSheet, TextInput, View } from 'react-native';

import type { AppRestyleTheme } from '@/theme';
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
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createStyles(theme.colors), [theme.colors]);
  const placeholderColor = theme.colors.categoryFilterNumericPlaceholder;

  return (
    <View style={styles.row}>
      <TextInput
        testID={minTestID}
        value={minValue}
        onChangeText={onSetMin}
        keyboardType='numeric'
        placeholder={minPlaceholder}
        placeholderTextColor={placeholderColor}
        style={styles.input}
      />
      <TextInput
        testID={maxTestID}
        value={maxValue}
        onChangeText={onSetMax}
        keyboardType='numeric'
        placeholder={maxPlaceholder}
        placeholderTextColor={placeholderColor}
        style={styles.input}
      />
    </View>
  );
});

function createStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    row: { flexDirection: 'row', gap: s(8) },
    input: {
      flex: 1,
      minHeight: vs(32),
      backgroundColor: colors.categoryFilterNumericFieldBg,
      borderRadius: s(10),
      paddingHorizontal: s(12),
      fontSize: 14,
      lineHeight: 16,
      fontWeight: '600',
      color: colors.categoryFilterNumericInputText,
    },
  });
}
