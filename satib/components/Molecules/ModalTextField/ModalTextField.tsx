import { memo, useMemo } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

import type { ModalTextFieldProps } from './ModalTextField.types';

function createModalTextFieldStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    field: {
      gap: vs(8),
      marginBottom: vs(12),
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
      color: colors.modalTextFieldLabel,
      fontSize: ms(14),
      lineHeight: ms(18),
      fontWeight: '600',
    },
    input: {
      minHeight: vs(44),
      borderRadius: ms(10),
      paddingHorizontal: s(14),
      paddingVertical: vs(12),
      fontSize: ms(15),
      lineHeight: ms(20),
      color: colors.modalTextFieldInputText,
      backgroundColor: colors.modalTextFieldInputBg,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.borderSubtle,
    },
    textArea: {
      minHeight: vs(120),
      paddingVertical: vs(12),
    },
    counter: {
      color: colors.modalTextFieldCounter,
      alignSelf: 'flex-end',
    },
  });
}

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
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createModalTextFieldStyles(theme.colors), [theme.colors]);
  const isTextArea = multiline || numberOfLines > 1;
  const inputValue = typeof value === 'string' ? value : '';
  const currentLength = Array.from(inputValue).length;

  return (
    <View style={styles.field}>
      {label ? (
        <Typography weight='semibold' style={styles.label}>
          {label}
        </Typography>
      ) : null}

      <TextInput
        testID={testID}
        value={inputValue}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.modalTextFieldPlaceholder}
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
