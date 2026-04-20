import { memo, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { SvgXml } from 'react-native-svg';

import { Typography } from '@/components/Typography';
import { ms, s, vs } from '@/utils/scale';

import { colors as colorsConstants } from '@/constants/Colors';
import type { SettingsFormCheckboxRowProps } from './SettingsFormCheckboxRow.types';

const CHECK_SVG_TEMPLATE = `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M13.3333 3.33333L5.66667 11L2.66667 8" stroke="currentColor" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`;

function createCheckboxStyles() {
  return StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: s(10),
      paddingVertical: vs(0),
    },
    square: {
      width: s(18),
      height: s(18),
      borderRadius: ms(4),
      borderWidth: 1,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colorsConstants.footerLink.background,
    },
    radioOuter: {
      borderRadius: s(9),
      backgroundColor: colorsConstants.footerLink.background,
    },
    radioInner: {
      width: s(10),
      height: s(10),
      borderRadius: s(5),
    },
    label: {
      color: colorsConstants.mainColor.text,
      fontSize: ms(12),
      lineHeight: vs(16),
    },
  });
}

export const SettingsFormCheckboxRow = memo(function SettingsFormCheckboxRow({
  label,
  checked,
  onToggle,
  testID,
  checkedColor: checkedColorProp,
  borderColor: borderColorProp,
  controlType = 'checkbox',
  disabled = false,
}: SettingsFormCheckboxRowProps) {
  const checkedColor =checkedColorProp ?? colorsConstants.badge.backgroundColor;
  const borderColor = borderColorProp ?? colorsConstants.footerLink.text;
  const styles = createCheckboxStyles();

  const squareDynamic = useMemo(
    () => ({
      borderColor: !checked ? checkedColor : borderColor,
      backgroundColor: checked ? checkedColor : colorsConstants.footerLink.background,
    }),
    [borderColor, checked, checkedColor, colorsConstants.footerLink.background]
  );
  const radioOuterDynamic = useMemo(
    () => ({
      borderColor: checked ? checkedColor : borderColor,
      backgroundColor: colorsConstants.footerLink.background,
    }),
    [borderColor, checked, checkedColor, colorsConstants.footerLink.background]
  );
  const radioInnerDynamic = useMemo(
    () => ({
      backgroundColor: checkedColor,
    }),
    [checkedColor]
  );

  return (
    <Pressable
      testID={testID}
      onPress={onToggle}
      disabled={disabled}
      accessibilityRole={controlType}
      accessibilityState={{ disabled, checked }}
      style={[styles.row, disabled ? { opacity: 0.5 } : null]}
    >
      {controlType === 'radio' ? (
        <View
          style={[
            styles.square,
            styles.radioOuter,
            radioOuterDynamic,
          ]}
        >
          {checked ? <View style={[styles.radioInner, radioInnerDynamic]} /> : null}
        </View>
      ) : (
        <View style={[styles.square, squareDynamic]}>
          {checked ? (
            <SvgXml xml={CHECK_SVG_TEMPLATE} width={s(16)} height={s(16)} color={colorsConstants.mainColor.text} />
          ) : null}
        </View>
      )}

      <Typography weight='regular' style={[styles.label,{
        color: colorsConstants.mainColor.text,
        fontSize: ms(14),
        lineHeight: ms(16),
      }]}>
        {label}
      </Typography>
    </Pressable>
  );
});
