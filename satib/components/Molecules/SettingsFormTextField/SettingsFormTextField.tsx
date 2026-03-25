import React, { memo, useMemo } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

import type { SettingsFormTextFieldProps } from './SettingsFormTextField.types';

export const SettingsFormTextField = memo(function SettingsFormTextField({
  label,
  value,
  placeholder = '',
  onChangeText,
  editable = true,
  testID,
  inputBackgroundColor,
  inputTextColor,
  placeholderTextColor,
  autoCapitalize = 'none',
  labelMarginBottom = 0,
}: SettingsFormTextFieldProps) {
  const { colors } = useTheme<AppRestyleTheme>();

  const bg = inputBackgroundColor ?? colors.settingsCardSurface;
  const txt = inputTextColor ?? colors.foregroundRegular;
  const placeholderResolved = placeholderTextColor ?? colors.modalTextFieldPlaceholder;

  const labelThemed = useMemo(
    () =>
      StyleSheet.create({
        label: {
          color: colors.settingsFormCheckboxLabel,
          marginBottom: labelMarginBottom,
        },
      }),
    [colors.settingsFormCheckboxLabel, labelMarginBottom]
  );

  const inputThemed = useMemo(
    () =>
      StyleSheet.create({
        input: {
          height: vs(50),
          borderRadius: ms(10),
          paddingHorizontal: s(14),
          fontSize: 16,
          paddingVertical: 0,
          backgroundColor: bg,
          color: txt,
          opacity: editable ? 1 : 0.9,
        },
      }),
    [bg, txt, editable]
  );

  return (
    <View style={styles.field}>
      <Typography variant='caption' weight='light' style={labelThemed.label}>
        {label}
      </Typography>

      <TextInput
        testID={testID}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={placeholderResolved}
        editable={editable}
        autoCorrect={false}
        autoCapitalize={autoCapitalize}
        style={inputThemed.input}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  field: {
    gap: vs(8),
  },
});
