import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';
import { useTheme } from '@shopify/restyle';
import { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppTextField } from '../AppTextField';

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
      <View style={{ width: '49%' }}>
        <AppTextField
          value={minValue}
          onChangeText={onSetMin}
          placeholder={minPlaceholder}
          placeholderTextColor={placeholderColor}
          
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
