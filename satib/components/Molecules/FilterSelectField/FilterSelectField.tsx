import React, { memo, useMemo } from 'react';
import { useTheme } from '@shopify/restyle';
import { Pressable, StyleSheet } from 'react-native';
import { SymbolView } from 'expo-symbols';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';

type FilterSelectFieldProps = {
  label: string;
  value: string;
  testID: string;
  onPress: () => void;
};

export const FilterSelectField = memo(function FilterSelectField({
  label,
  value,
  testID,
  onPress,
}: FilterSelectFieldProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createStyles(theme.colors), [theme.colors]);

  return (
    <>
      <Typography weight='light' style={styles.label}>
        {label}
      </Typography>
      <Pressable testID={testID} style={styles.selectField} onPress={onPress}>
        <Typography weight='medium' style={styles.selectValue}>
          {value}
        </Typography>
        <SymbolView
          name={{ ios: 'chevron.down', android: 'expand_more', web: 'expand_more' }}
          size={s(12)}
          tintColor={theme.colors.categoryFilterSelectChevron}
        />
      </Pressable>
    </>
  );
});

function createStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    label: { color: colors.categoryFilterSelectLabel, fontSize: 16, lineHeight: 18 },
    selectField: {
      minHeight: vs(32),
      backgroundColor: colors.categoryFilterSelectFieldBg,
      borderRadius: s(10),
      paddingHorizontal: s(12),
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    selectValue: { color: colors.categoryFilterSelectValue, fontSize: 14, lineHeight: 16 },
  });
}
