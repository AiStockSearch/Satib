import type { TextFieldScrollMeta } from '@/components/Molecules/AppTextField/useTextFieldAutoScroll';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';
import { useTheme } from '@shopify/restyle';
import { memo, useLayoutEffect, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppTextField } from '../AppTextField';

type NumericRangeTextFieldSectionScroll = {
  registerField: (id: string, meta: TextFieldScrollMeta) => void;
  scheduleFocusScroll: (id: string) => void;
  sectionIndex: number;
  itemIndex: number;
  minFieldId: string;
  maxFieldId: string;
};

type NumericRangeInputsProps = {
  minTestID: string;
  maxTestID: string;
  minValue: string;
  maxValue: string;
  minPlaceholder: string;
  maxPlaceholder: string;
  onSetMin: (value: string) => void;
  onSetMax: (value: string) => void;
  textFieldSectionScroll?: NumericRangeTextFieldSectionScroll;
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
  textFieldSectionScroll,
}: NumericRangeInputsProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createStyles(theme.colors), [theme.colors]);
  const placeholderColor = theme.colors.categoryFilterNumericPlaceholder;

  useLayoutEffect(() => {
    if (!textFieldSectionScroll) return;
    const { registerField, sectionIndex, itemIndex, minFieldId, maxFieldId } = textFieldSectionScroll;
    const meta = { mode: 'sectionList' as const, sectionIndex, itemIndex };
    registerField(minFieldId, meta);
    registerField(maxFieldId, meta);
  }, [textFieldSectionScroll]);

  const onMinFocus = textFieldSectionScroll
    ? () => textFieldSectionScroll.scheduleFocusScroll(textFieldSectionScroll.minFieldId)
    : undefined;
  const onMaxFocus = textFieldSectionScroll
    ? () => textFieldSectionScroll.scheduleFocusScroll(textFieldSectionScroll.maxFieldId)
    : undefined;

  return (
    <View style={styles.row}>
      <View style={{ width: '49%' }}>
        <AppTextField
          value={minValue}
          onChangeText={onSetMin}
          placeholder={minPlaceholder}
          placeholderTextColor={placeholderColor}
          onFocus={onMinFocus}
          inputProps={{
            testID: minTestID,
            keyboardType: 'numeric',
          }}
          inputStyle={{ width: '100%', flex: 1 }}
        />
      </View>
      <View style={{  width: '49%' }}>
        <AppTextField
          value={maxValue}
          onChangeText={onSetMax}
          placeholder={maxPlaceholder}
          placeholderTextColor={placeholderColor}
          onFocus={onMaxFocus}
          inputProps={{
            testID: maxTestID,
            keyboardType: 'numeric',
          }}
          inputStyle={{ width: '100%' }}
        />
      </View>
    </View>
  );
});

function createStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    row: { flexDirection: 'row', gap: s(8), width: '100%' },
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
