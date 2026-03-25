import React, { memo, useCallback } from 'react';
import { StyleSheet, View } from 'react-native';

import { SettingsActionRow } from '@/components/Molecules/SettingsActionRow';
import type { SettingsActionRowModel } from '@/components/Molecules/SettingsActionRow';
import { useColorScheme } from '@/components/useColorScheme';

import type { SettingsActionBlockProps } from './SettingsActionBlock.types';

export const SettingsActionBlock = memo(function SettingsActionBlock({
  id,
  rows,
  testID = `settings-block-${id}`,
  separatorColor,
}: SettingsActionBlockProps) {
  const scheme = useColorScheme();
  const iconColor = scheme === 'dark' ? 'hsla(0, 0%, 100%, 0.82)' : 'hsla(0, 0%, 0%, 0.75)';
  const chevronColor = scheme === 'dark' ? 'hsla(0, 0%, 100%, 0.6)' : 'hsla(0, 0%, 0%, 0.35)';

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

