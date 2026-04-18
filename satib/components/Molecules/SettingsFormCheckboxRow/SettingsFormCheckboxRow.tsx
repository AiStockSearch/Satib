import React, { memo, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { SvgXml } from 'react-native-svg';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

import type { SettingsFormCheckboxRowProps } from './SettingsFormCheckboxRow.types';

const GLYPH = '{{STROKE}}';

const CHECK_SVG_TEMPLATE = `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M13.3333 3.33333L5.66667 11L2.66667 8" stroke="${GLYPH}" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`;

function createCheckboxStyles(colors: AppRestyleTheme['colors']) {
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
      backgroundColor: colors.notificationCardSurface,
    },
    radioOuter: {
      borderRadius: s(9),
      backgroundColor: colors.notificationCardSurface,
    },
    radioInner: {
      width: s(10),
      height: s(10),
      borderRadius: s(5),
    },
    label: {
      color: colors.settingsFormCheckboxLabel,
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
  const theme = useTheme<AppRestyleTheme>();
  const checkedColor =checkedColorProp ?? theme.colors.figmaSystemSuccess;
  const borderColor = borderColorProp ?? theme.colors.settingsRowSeparator;
  const styles = useMemo(() => createCheckboxStyles(theme.colors), [theme.colors]);
  const checkSvg = useMemo(
    // Галочка должна быть контрастной на `checkedColor` (обычно светлая).
    () => CHECK_SVG_TEMPLATE.split(GLYPH).join(theme.colors.notificationCardSurface),
    [theme.colors.notificationCardSurface]
  );

  const squareDynamic = useMemo(
    () => ({
      borderColor: !checked ? checkedColor : borderColor,
      backgroundColor: checked ? checkedColor : theme.colors.notificationCardSurface,
    }),
    [borderColor, checked, checkedColor, theme.colors.notificationCardSurface]
  );
  const radioOuterDynamic = useMemo(
    () => ({
      borderColor: checked ? checkedColor : borderColor,
      backgroundColor: theme.colors.notificationCardSurface,
    }),
    [borderColor, checked, checkedColor, theme.colors.notificationCardSurface]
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
            <SvgXml xml={checkSvg} width={s(16)} height={s(16)} />
          ) : null}
        </View>
      )}

      <Typography weight='regular' style={[styles.label,{
        color: theme.colors.advertisementHeaderTitle,
        fontSize: ms(14),
        lineHeight: ms(16),
      }]}>
        {label}
      </Typography>
    </Pressable>
  );
});
