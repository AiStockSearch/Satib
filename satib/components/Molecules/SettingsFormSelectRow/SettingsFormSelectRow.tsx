import React, { memo, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { SymbolView } from 'expo-symbols';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

import type { SettingsFormSelectRowProps } from './SettingsFormSelectRow.types';

export const SettingsFormSelectRow = memo(function SettingsFormSelectRow({
  label,
  value,
  placeholder = '',
  onPress,
  testID,
  containerBackgroundColor,
  valueTextColor,
  chevronTintColor,
  labelMarginBottom = 0,
  chevronName = { ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' },
  chevronSize = 16,
  chevronRotateDeg = '90deg',
}: SettingsFormSelectRowProps) {
  const { colors } = useTheme<AppRestyleTheme>();

  const rowBg = containerBackgroundColor ?? colors.settingsCardSurface;
  const valColor = valueTextColor ?? colors.settingsFormCheckboxLabel;
  const chevTint = chevronTintColor ?? colors.modalIconSecondary;

  const labelThemed = useMemo(
    () =>
      StyleSheet.create({
        label: {
          marginBottom: labelMarginBottom,
          color: colors.settingsFormCheckboxLabel,
        },
      }),
    [colors.settingsFormCheckboxLabel, labelMarginBottom]
  );

  const chevronStyle = useMemo(
    () => ({ transform: [{ rotate: chevronRotateDeg }] }),
    [chevronRotateDeg]
  );

  return (
    <View style={styles.field}>
      <Typography variant='caption' weight='light' style={labelThemed.label}>
        {label}
      </Typography>

      <Pressable testID={testID} onPress={onPress} accessibilityRole='button' style={[styles.selectRow, { backgroundColor: rowBg }]}>
        <Typography variant='span' weight='light' style={[styles.valueText, { color: valColor }]} numberOfLines={1}>
          {value || placeholder}
        </Typography>

        <View style={styles.chevronWrap}>
          <SymbolView name={chevronName} size={chevronSize} tintColor={chevTint} style={chevronStyle} />
        </View>
      </Pressable>
    </View>
  );
});

const styles = StyleSheet.create({
  field: {
    gap: vs(8),
  },
  selectRow: {
    height: vs(50),
    borderRadius: ms(10),
    paddingHorizontal: s(14),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  valueText: {
    flex: 1,
    marginRight: s(12),
  },
  chevronWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
