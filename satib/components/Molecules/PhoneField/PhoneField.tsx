import React, { memo, useCallback, useMemo } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { SvgXml } from 'react-native-svg';

import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';
import { Typography } from '@/components/Typography';
import { digitsOnly, getNationalPlaceholder, getPhoneFlagSvg } from '@/utils/phone';
import type { PhoneFieldProps } from './PhoneField.types';

export const PhoneField = memo(function PhoneField({
  label,
  country,
  digits,
  onChangeDigits,
  onPressCountry,
  testIDPrefix = 'phone-field',
  errorMessage,
  placeholderOverride,
  editable = true,
  inputRef,
  onFocusInput,
  onBlurInput,
  onSubmitEditing,
  returnKeyType = 'next',
}: PhoneFieldProps) {
  const { colors } = useTheme<AppRestyleTheme>();
  const placeholder = useMemo(
    () => (placeholderOverride && placeholderOverride.trim().length > 0 ? placeholderOverride : getNationalPlaceholder(country)),
    [country, placeholderOverride],
  );
  const isIncomplete = digits.length > 0 && digits.length < country.nationalNumberLength;
  const isDisabled = !editable;
  const isCountryDisabled = isDisabled || !onPressCountry;

  const styles = useMemo(
    () =>
      StyleSheet.create({
        label: {
          color: colors.foregroundRegular,
          marginBottom: vs(8),
          width: '100%',
        },
        row: {
          flexDirection: 'row',
          alignItems: 'center',
          borderRadius: ms(12),
          backgroundColor: colors.backgroundSurface,
          borderWidth: ms(1),
          borderColor: colors.settingsCardBorder,
          height: vs(38),
          gap: s(10),
          width: '100%',
          opacity: isDisabled ? 0.9 : 1,
        },
        rowIncomplete: {
          backgroundColor: colors.settingsCardSurface,
        },
        rowError: {
          borderColor: colors.errorPrimary,
        },
        countryButton: {
          flexDirection: 'row',
          alignItems: 'center',
          gap: s(6),
          paddingLeft: s(10),
          height: vs(36),
          justifyContent: 'center',
        },
        flag: {
          width: s(25),
          height: vs(15),
          borderRadius: ms(4),
          borderWidth: ms(1),
          borderColor: colors.settingsCardBorder,
          overflow: 'hidden',
        },
        dialCode: {
          color: colors.foregroundRegular,
          fontSize: ms(14),
          lineHeight: ms(16),
        },
        input: {
          flex: 1,
          color: colors.foregroundRegular,
          paddingVertical: 0,
          fontSize: ms(14),
          lineHeight: ms(16),
        },
        error: {
          color: colors.errorPrimary,
          marginTop: vs(8),
          fontSize: ms(12),
          lineHeight: ms(14),
          width: '100%',
        },
      }),
    [colors, isDisabled]
  );

  const handleChangeText = useCallback(
    (text: string) => {
      const next = digitsOnly(text).slice(0, country.nationalNumberLength);
      onChangeDigits(next);
    },
    [country, digits, onChangeDigits]
  );

  return (
    <View style={{ width: '100%' }} testID={`${testIDPrefix}.root`}>
      <Typography
        variant='span'
        weight='semibold'
        style={styles.label}
        lightColor={colors.foregroundRegular}
        darkColor={colors.foregroundRegular}
      >
        {label}
      </Typography>

      <View style={[styles.row, isIncomplete ? styles.rowIncomplete : undefined, errorMessage ? styles.rowError : undefined]}>
        <Pressable
          testID={`${testIDPrefix}.countryButton`}
          accessibilityRole='button'
          style={styles.countryButton}
          disabled={isCountryDisabled}
          onPress={onPressCountry}
        >
          <SvgXml xml={getPhoneFlagSvg(country.id)} width={s(25)} height={vs(15)} style={styles.flag} />
          <Typography
            variant='span'
            style={styles.dialCode}
            lightColor={colors.foregroundRegular}
            darkColor={colors.foregroundRegular}
          >
            {country.dialCode}
          </Typography>
        </Pressable>

        <TextInput
          ref={inputRef}
          testID={`${testIDPrefix}.input`}
          value={digits}
          onChangeText={handleChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.settingsFormCheckboxLabel}
          keyboardType='number-pad'
          autoCapitalize='none'
          autoComplete='tel'
          textContentType='telephoneNumber'
          importantForAutofill='yes'
          onFocus={onFocusInput}
          onBlur={onBlurInput}
          onSubmitEditing={onSubmitEditing}
          returnKeyType={returnKeyType}
          blurOnSubmit={false}
          editable={!isDisabled}
          style={styles.input}
        />
      </View>

      {errorMessage ? (
        <Typography variant='caption' style={styles.error}>
          {errorMessage}
        </Typography>
      ) : null}
    </View>
  );
});

