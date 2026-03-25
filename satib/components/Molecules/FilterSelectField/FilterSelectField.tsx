import React, { memo } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { SymbolView } from 'expo-symbols';
import { Typography } from '@/components/Typography';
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
  return (
    <>
      <Typography  weight='light' style={styles.label}>
        {label}
      </Typography>
      <Pressable testID={testID} style={styles.selectField} onPress={onPress}>
        <Typography weight='medium' style={styles.selectValue}>
          {value}
        </Typography>
        <SymbolView
          name={{ ios: 'chevron.down', android: 'expand_more', web: 'expand_more' }}
          size={s(12)}
          tintColor='hsla(0, 0%, 0%, 0.55)'
        />
      </Pressable>
    </>
  );
});

const styles = StyleSheet.create({
  label: { color: 'rgb(36,36,36)', fontSize: 16, lineHeight: 18 },
  selectField: {
    minHeight: vs(32),
    backgroundColor: 'white',
    borderRadius: s(10),
    paddingHorizontal: s(12),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  selectValue: { color: 'rgb(31,31,31)', fontSize: 14, lineHeight: 16 },
});

