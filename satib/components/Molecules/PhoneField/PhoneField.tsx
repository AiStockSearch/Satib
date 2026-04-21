import React, { memo, useCallback, useMemo } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { SvgXml } from 'react-native-svg';

import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';
import { Typography } from '@/components/Typography';
import { digitsOnly, getNationalPlaceholder, getPhoneFlagSvg } from '@/utils/phone';
import type { PhoneFieldProps } from './PhoneField.types';
import { colorsInputStyles } from '@/constants/Colors';
import { colors as colorsConstants } from '@/constants/Colors';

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
          color: colorsConstants.mainColor.text,
          marginBottom: vs(8),
          fontSize: ms(14),
          lineHeight: ms(14),
          letterSpacing: 0,
        },
        row: {
          flexDirection: 'row',
          alignItems: 'center',
          borderRadius: ms(12),
          backgroundColor: colorsConstants.footerLink.background,
          borderWidth: ms(1),
          borderColor: colorsConstants.footerLink.text,
          height: vs(38),
          gap: s(10),
          width: '100%',
          opacity: isDisabled ? 0.9 : 1,
        },
        rowIncomplete: {
          backgroundColor: colorsConstants.footerLink.background,
        },
        rowError: {
          borderColor: colorsConstants.dangerPrimary.text,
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
          color: colorsConstants.mainColor.text,
          fontSize: ms(14),
          lineHeight: ms(14),
          paddingTop: ms(3),
        },
        input: {
          flex: 1,
          color: colorsConstants.mainColor.text,
          paddingVertical: 0,
          fontSize: ms(14),
          lineHeight: ms(14),
        },
        error: {
          color: colorsConstants.dangerPrimary.text,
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
        weight='regular'
        style={styles.label}
        lightColor={colorsConstants.mainColor.text}
        darkColor={colorsConstants.mainColor.text}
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
          style={[styles.input, colorsInputStyles.input]}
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

