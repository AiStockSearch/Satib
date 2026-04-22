import { AppTextField } from '@/components/Molecules/AppTextField';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { useTheme } from '@shopify/restyle';
import { memo, useCallback, useMemo } from 'react';
import { Keyboard, Pressable, View } from 'react-native';
import { SvgXml } from 'react-native-svg';

import { ms, s } from '@/utils/scale';

const PICKER_CHEVRON_XML = `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>`;

type FilterSelectFieldProps = {
  label: string;
  value: string;
  testID: string;
  onPress: () => void;
  isRequired?: boolean;
  disabled?: boolean;
  status?: 'default' | 'success' | 'error';
  errorText?: string;
  /** Показать кнопку сброса рядом с chevron (не открывает модалку по зоне ×). */
  onClear?: () => void;
  clearAccessibilityLabel?: string;
};

export const FilterSelectField = memo(function FilterSelectField({
  label,
  value,
  testID,
  onPress,
  isRequired,
  disabled = false,
  status,
  errorText,
  onClear,
  clearAccessibilityLabel,
}: FilterSelectFieldProps) {
  const theme = useTheme<AppRestyleTheme>();
  const required = isRequired ?? String(label ?? '').includes('*');
  const fallbackStatus = required && value.trim().length === 0 ? 'error' : undefined;
  const resolvedStatus = status ?? fallbackStatus;

  const handlePickerPress = useCallback(() => {
    Keyboard.dismiss();
    onPress();
  }, [onPress]);

  const rightAccessory = useMemo(() => {
    if (disabled || !onClear || !value.trim()) {
      return undefined;
    }
    const muted = theme.colors.foregroundSubdued;
    return (
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: s(6) }}>
        <Pressable
          accessibilityRole='button'
          accessibilityLabel={clearAccessibilityLabel ?? 'Clear'}
          testID={`${testID}-clear`}
          hitSlop={10}
          disabled={disabled}
          onPress={() => {
            Keyboard.dismiss();
            onClear();
          }}
        >
          <Typography style={{ fontSize: ms(18), lineHeight: ms(20), color: muted }}>×</Typography>
        </Pressable>
        <SvgXml xml={PICKER_CHEVRON_XML} width={16} height={16} color={theme.colors.foregroundRegular} />
      </View>
    );
  }, [clearAccessibilityLabel, disabled, onClear, testID, theme.colors.foregroundRegular, theme.colors.foregroundSubdued, value]);

  return (
    <AppTextField
      testID={testID}
      value={value}
      label={label}
      mode='picker'
      editable={!disabled}
      onChangeText={() => null}
      status={resolvedStatus}
      errorText={errorText}
      onPress={disabled ? undefined : handlePickerPress}
      rightAccessory={rightAccessory}
      inputProps={{ multiline: true }}
    />
  );
});
