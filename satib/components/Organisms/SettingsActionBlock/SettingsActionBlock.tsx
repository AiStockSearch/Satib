import { memo, useCallback } from 'react';
import { StyleSheet, View } from 'react-native';

import type { SettingsActionRowModel } from '@/components/Molecules/SettingsActionRow';
import { SettingsActionRow } from '@/components/Molecules/SettingsActionRow';
import { colors as colorsConstants } from '@/constants/Colors';
import type { SettingsActionBlockProps } from './SettingsActionBlock.types';

export const SettingsActionBlock = memo(function SettingsActionBlock({
  id,
  rows,
  testID = `settings-block-${id}`,
}: SettingsActionBlockProps) {
  const iconColor = colorsConstants.mainColor.text;
  const chevronColor = colorsConstants.footerLink.text;

  const renderRow = useCallback(
    (row: SettingsActionRowModel) => {

      return (
        <SettingsActionRow
          key={row.id}
          row={row}
          iconColor={iconColor}
          chevronColor={chevronColor}
        />
      );
    },
    [rows,  iconColor, chevronColor]
  );

  return (
    <View style={[styles.block]} testID={testID} accessibilityRole='summary'>
      {rows.map((row, idx:number) => renderRow(row, idx))}
    </View>
  );
});

const styles = StyleSheet.create({
  block: {
    overflow: 'hidden',
  },
});

