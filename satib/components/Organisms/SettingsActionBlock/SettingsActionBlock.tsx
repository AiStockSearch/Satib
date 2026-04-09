import React, { memo, useCallback } from 'react';
import { StyleSheet, View } from 'react-native';

import type { SettingsActionRowModel } from '@/components/Molecules/SettingsActionRow';
import { SettingsActionRow } from '@/components/Molecules/SettingsActionRow';

import type { AppRestyleTheme } from '@/theme';
import { useTheme } from '@shopify/restyle';
import type { SettingsActionBlockProps } from './SettingsActionBlock.types';

export const SettingsActionBlock = memo(function SettingsActionBlock({
  id,
  rows,
  testID = `settings-block-${id}`,
  separatorColor,
}: SettingsActionBlockProps) {
  const { colors } = useTheme<AppRestyleTheme>();
  const iconColor = colors.modalBodyText;
  const chevronColor = colors.modalBodyText;

  const renderRow = useCallback(
    (row: SettingsActionRowModel, index: number) => {
      const showSeparator = index < rows.length - 1;

      return (
        <SettingsActionRow
          key={row.id}
          row={row}
          showSeparator={showSeparator}
          separatorColor={separatorColor}
          iconColor={iconColor}
          chevronColor={chevronColor}
        />
      );
    },
    [rows, separatorColor, iconColor, chevronColor]
  );

  return (
    <View
      style={[styles.block]}
      testID={testID}
      accessibilityRole='summary'
    >
      {rows.map((row, idx) => renderRow(row, idx))}
    </View>
  );
});

const styles = StyleSheet.create({
  block: {
    overflow: 'hidden',
  },
});

