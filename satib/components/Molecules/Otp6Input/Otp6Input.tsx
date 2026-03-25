import React, { memo, useCallback, useMemo, useRef } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';
import type { Otp6InputProps } from './Otp6Input.types';

const OTP_LEN = 4;

function normalizeOtp(input: string): string {
  return input.replace(/\D/g, '').slice(0, OTP_LEN);
}

function splitOtp(value: string): string[] {
  const normalized = normalizeOtp(value);
  return Array.from({ length: OTP_LEN }, (_, i) => normalized[i] ?? '');
}

export const Otp6Input = memo(function Otp6Input({
  value,
  onChange,
  disabled = false,
  testIDPrefix = 'otp6',
}: Otp6InputProps) {
  const { colors } = useTheme<AppRestyleTheme>();
  const inputsRef = useRef<Array<TextInput | null>>([]);

  const digits = useMemo(() => splitOtp(value), [value]);

  const styles = useMemo(
    () =>
      StyleSheet.create({
        row: {
          flexDirection: 'row',
          justifyContent: 'center',
          gap: s(10),
        },
        cellWrap: {
          width: s(44),
          height: vs(44),
          borderRadius: ms(10),
          backgroundColor: colors.settingsCardSurface,
          borderWidth: ms(1),
          borderColor: colors.settingsCardBorder,
          alignItems: 'center',
          justifyContent: 'center',
        },
        cellWrapFilled: {
          backgroundColor: colors.backgroundSurface,
        },
        cellWrapActive: {
          borderColor: colors.authStubCtaBg,
        },
        input: {
          width: '100%',
          height: '100%',
          textAlign: 'center',
          color: colors.foregroundRegular,
          fontSize: ms(18),
          fontWeight: '600',
        },
      }),
    [colors]
  );

  const focusIndex = useCallback((idx: number) => {
    inputsRef.current[idx]?.focus();
  }, []);

  const onPressCell = useCallback(
    (idx: number) => {
      if (disabled) return;
      focusIndex(idx);
    },
    [disabled, focusIndex]
  );

  const onChangeAt = useCallback(
    (idx: number, text: string) => {
      if (disabled) return;
      const nextDigits = splitOtp(value);
      const normalized = normalizeOtp(text);

      if (normalized.length === 0) {
        nextDigits[idx] = '';
        onChange(normalizeOtp(nextDigits.join('')));
        return;
      }

      // Paste or fast typing: distribute from current index.
      for (let i = 0; i < normalized.length; i += 1) {
        const target = idx + i;
        if (target >= OTP_LEN) break;
        nextDigits[target] = normalized[i] ?? '';
      }
      const nextValue = normalizeOtp(nextDigits.join(''));
      onChange(nextValue);

      const nextFocus = Math.min(OTP_LEN - 1, idx + normalized.length);
      if (nextValue.length < OTP_LEN) focusIndex(nextFocus);
    },
    [disabled, focusIndex, onChange, value]
  );

  const onKeyPressAt = useCallback(
    (idx: number, key: string) => {
      if (disabled) return;
      if (key !== 'Backspace') return;
      const currentDigits = splitOtp(value);
      if (currentDigits[idx]) return;
      if (idx === 0) return;
      focusIndex(idx - 1);
    },
    [disabled, focusIndex, value]
  );

  const activeIndex = useMemo(() => Math.min(normalizeOtp(value).length, OTP_LEN - 1), [value]);

  return (
    <View style={styles.row} testID={`${testIDPrefix}.root`}>
      {digits.map((d, idx) => {
        const isActive = idx === activeIndex;
        const isFilled = d.length > 0;
        return (
          <Pressable
            key={idx}
            accessibilityRole='button'
            onPress={() => onPressCell(idx)}
            style={[
              styles.cellWrap,
              isFilled ? styles.cellWrapFilled : undefined,
              isActive ? styles.cellWrapActive : undefined,
            ]}
            testID={`${testIDPrefix}.cell.${idx}`}
          >
            <TextInput
              ref={(node) => {
                inputsRef.current[idx] = node;
              }}
              testID={`${testIDPrefix}.input.${idx}`}
              value={d}
              editable={!disabled}
              keyboardType='number-pad'
              textContentType='oneTimeCode'
              autoComplete='sms-otp'
              importantForAutofill='yes'
              maxLength={OTP_LEN}
              onChangeText={(text) => onChangeAt(idx, text)}
              onKeyPress={(e) => onKeyPressAt(idx, e.nativeEvent.key)}
              style={styles.input}
            />
          </Pressable>
        );
      })}
    </View>
  );
});

