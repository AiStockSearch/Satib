import { useTheme } from '@shopify/restyle';
import React, { forwardRef, memo, useCallback, useImperativeHandle, useMemo, useRef, useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

import { SvgXml } from 'react-native-svg';
import type { AppTextFieldHandle, AppTextFieldProps } from './AppTextField.types';
import { colors as colorsConstants } from '@/constants/Colors';

const DEFAULT_TEST_ID = 'app-text-field';

const svg = [`
<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_2102_75263)">
<path d="M7.63576 15.7205C7.09031 16.266 6.60546 16.3266 6.12061 15.7205C5.63576 14.266 4.60546 12.2054 3.39334 10.6296C2.9691 10.0235 3.69637 9.35687 5.0297 10.7508C5.75698 11.5387 6.36304 12.3872 6.84789 13.2357C8.84789 9.96293 12.363 6.20535 15.6358 4.14474C16.5449 3.59929 16.6661 3.84171 16.7873 4.14474C12.9691 7.05384 9.51455 11.4175 7.63576 15.7205Z" fill="#6EC684"/>
</g>
<defs>
<clipPath id="clip0_2102_75263">
<rect width="20" height="20" fill="white"/>
</clipPath>
</defs>
</svg>
`,
  `<svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_2102_75227)">
<path d="M6.5 8C6.5 8.27614 6.27614 8.5 6 8.5C5.72386 8.5 5.5 8.27614 5.5 8C5.5 7.72386 5.72386 7.5 6 7.5C6.27614 7.5 6.5 7.72386 6.5 8Z" fill="#DA354D"/>
<path d="M6 3.5V6.5M11 6C11 8.76142 8.76142 11 6 11C3.23858 11 1 8.76142 1 6C1 3.23858 3.23858 1 6 1C8.76142 1 11 3.23858 11 6Z" stroke="#DA354D" stroke-width="0.874991" stroke-linecap="round"/>
</g>
<defs>
<clipPath id="clip0_2102_75227">
<rect width="12" height="12" fill="white"/>
</clipPath>
</defs>
</svg>
`,
  `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M6 12L10 8L6 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`]

function createBaseStyles() {
  return StyleSheet.create({
    root: {
      width: '100%',
      minWidth: '100%',
    },
    field: {
      gap: vs(8),
    },
    inputRow: {
      minHeight: vs(38),
      paddingVertical: vs(6),
      borderRadius: ms(8),
      paddingLeft: s(15),
      paddingRight: s(12),
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: s(10),
    },
    input: {
      flex: 1,
      paddingVertical: 0,
      margin: 0,
      padding: 0,
      fontSize: ms(14),
      lineHeight: ms(16),
    },
    leftAccessoryWrap: {
      minWidth: s(16),
      minHeight: vs(16),
      alignItems: 'center',
      justifyContent: 'center',
    },
    rightIconWrap: {
      width: s(20),
      height: s(20),
      alignItems: 'center',
      justifyContent: 'center',
    },
    rightAccessoryWrap: {
      minWidth: s(20),
      minHeight: vs(20),
      alignItems: 'center',
      justifyContent: 'center',
    },
    helperRow: {
      top: -vs(2),
      flexDirection: 'row',
      alignItems: 'center',
      gap: s(4),
      paddingLeft: s(0),
    },
    helperIconWrap: {
      width: s(12),
      height: s(12),
      top: -vs(1),
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
}

const AppTextFieldInner = forwardRef(function AppTextFieldInner(
  {
    label,
    labelStyle,
    value,
    placeholder = '',
    placeholderTextColor,
    onChangeText,
    testID = DEFAULT_TEST_ID,
    inputTestID,
    editable = true,
    mode = 'default',
    onPress,
    status = 'default',
    errorText,
    fakePlaceholder,
    autoFocus,
    selectTextOnFocus,
    onSubmitEditing,
    onFocus: onFocusProp,
    onBlur: onBlurProp,
    leftAccessory,
    rightAccessory,
    inputRowStyle,
    inputStyle,
    inputProps,
  }: AppTextFieldProps,
  ref: React.ForwardedRef<AppTextFieldHandle>,
) {
  const theme = useTheme<AppRestyleTheme>();
  const base = useMemo(() => createBaseStyles(), []);
  const inputRef = useRef<TextInput>(null);
  const [isFocused, setIsFocused] = useState(false);

  useImperativeHandle(
    ref,
    () => ({
      focus: () => inputRef.current?.focus(),
      blur: () => inputRef.current?.blur(),
    }),
    [],
  );

  const onFocus = useCallback((e: any) => {
    setIsFocused(true);
    onFocusProp?.(e);
  }, [onFocusProp]);

  const onBlur = useCallback((e: any) => {
    setIsFocused(false);
    onBlurProp?.(e);
  }, [onBlurProp]);

  const isDisabled = !editable;
  const isError = status === 'error';
  const isSuccess = status === 'success';

  const colors = theme.colors;

  const themed = useMemo(() => {
    const borderColor = isDisabled
      ? 'transparent'
      : isError
        ? colors.figmaSystemError
        : isSuccess
          ? colors.figmaSystemSuccess
          : isFocused
            ? colors.figmaBasePrimary
            : colors.borderSubtle;

    /** Не `backgroundSurface`: на модалках/канвасе surface совпадает с подложкой — поле «пропадает». */
    const backgroundColor = isDisabled ? colorsConstants.footerLink.background : colorsConstants.footerLink.background;

    const labelColor = isDisabled ? colorsConstants.footerLink.text : colorsConstants.mainColor.text;
    const inputTextColor = isDisabled ? colorsConstants.footerLink.text : colorsConstants.mainColor.text;
    const placeholderColor = isDisabled ? colorsConstants.footerLink.text : colorsConstants.footerLink.text;

    return StyleSheet.create({
      label: {
        color: labelColor,
        fontSize: ms(14),
        lineHeight: ms(16),
        bottom: -s(4)
      },
      inputRow: {
        backgroundColor,
        borderWidth: 1,
        borderColor,
      },
      inputRowActive: {
        borderColor: colorsConstants.mainColor.text,
      },
      input: {
        color: inputTextColor,
      },
      placeholder: {
        color: placeholderColor,
      },
      successIcon: {
        tintColor: colorsConstants.badge.backgroundColor,
      },
      errorHelperText: {
        color: colorsConstants.dangerPrimary.text,
        fontSize: ms(13),
        lineHeight: ms(13),
      },
      errorHelperIcon: {
        tintColor: colors.errorPrimary,
      },
    });
  }, [
    colors.borderSubtle,
    colors.buttonBackgroundPlain,
    colors.modalTextFieldInputBg,
    colors.errorPrimary,
    colors.figmaBasePrimary,
    colors.figmaSystemSuccess,
    colors.foregroundRegular,
    colors.foregroundSubdued,
    colors.highlightPrimaryDisabled,
    isDisabled,
    isError,
    isFocused,
    isSuccess,
  ]);

  const rightIconName = isSuccess ? ('checkmark.circle.fill' as any) : undefined;
  const isPicker = mode === 'picker' || typeof onPress === 'function';
  const showChevron = mode === 'picker';
  const resolvedSelectTextOnFocus = selectTextOnFocus ?? !isPicker;

  const pressableStyle = (pressed: boolean) => {
    if (fakePlaceholder) return {};
    if (pressed && !isDisabled) return themed.inputRowActive;
    return {}
  }

  return (
    <View style={base.root} testID={testID}>
      <View style={base.field}>
        {!fakePlaceholder && label != null ? (
          <Typography style={[themed.label, labelStyle]}>{label}</Typography>
        ) : null}

        <Pressable
          testID={`${testID}.inputRow`}
          accessibilityRole={isPicker ? 'button' : undefined}
          accessibilityState={isPicker ? { disabled: !editable } : undefined}
          disabled={!editable}
          onPress={onPress}
          onTouchStart={() => {
            if (isPicker) return;
            inputRef.current?.focus();
          }}
          style={({ pressed }) => [
            base.inputRow,
            themed.inputRow,
            pressableStyle(pressed),
            inputRowStyle,
          ]}
        >
          {leftAccessory ? <View style={base.leftAccessoryWrap}>{leftAccessory}</View> : null}
          <TextInput
            ref={inputRef}
            testID={inputTestID ?? `${testID}.input`}
            value={value}
            onChangeText={onChangeText}
            placeholder={placeholder}
            placeholderTextColor={placeholderTextColor ?? colorsConstants.footerLink.text}
            editable={!isDisabled && !isPicker}
            pointerEvents={isPicker ? 'none' : 'auto'}
            selectTextOnFocus={resolvedSelectTextOnFocus}
            autoCorrect={false}
            autoFocus={autoFocus}
            onSubmitEditing={onSubmitEditing}
            onFocus={onFocus}
            onBlur={onBlur}
            style={[base.input, themed.input, inputStyle]}
            {...inputProps}
          />

          {rightAccessory ? (
            <View style={base.rightAccessoryWrap} testID={`${testID}.rightAccessory`}>
              {rightAccessory}
            </View>
          ) : rightIconName ? (
            <View style={base.rightIconWrap} testID={`${testID}.rightIcon`}>
              <SvgXml xml={svg[0]} width={20} height={20} />
            </View>
          ) : showChevron ? (
            <View style={base.rightIconWrap} testID={`${testID}.chevron`}>
              <SvgXml xml={svg[2]} width={16} height={16} color={colorsConstants.mainColor.text} />
            </View>
          ) : null}
        </Pressable>

        {isError && errorText ? (
          <View style={base.helperRow} testID={`${testID}.error`}>
            <View style={base.helperIconWrap}>
              <SvgXml xml={svg[1]} width={16} height={16} color={colorsConstants.dangerPrimary.text} />
            </View>
            <Typography style={themed.errorHelperText}>{errorText}</Typography>
          </View>
        ) : null}
      </View>
    </View>
  );
});

export const AppTextField = memo(AppTextFieldInner);

