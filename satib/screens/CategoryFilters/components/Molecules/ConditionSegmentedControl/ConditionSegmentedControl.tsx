import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Typography } from '@/components/Typography';
import { s, vs } from '@/utils/scale';

type ConditionValue = 'any' | 'new' | 'used';

type ConditionSegmentedControlProps = {
  value: ConditionValue;
  labels: { any: string; new: string; used: string };
  onChange: (value: ConditionValue) => void;
};

export const ConditionSegmentedControl = memo(function ConditionSegmentedControl({
  value,
  labels,
  onChange,
}: ConditionSegmentedControlProps) {
  const options: Array<{ id: ConditionValue; label: string; testID: string }> = [
    { id: 'any', label: labels.any, testID: 'category-filters-condition-any' },
    { id: 'new', label: labels.new, testID: 'category-filters-condition-new' },
    { id: 'used', label: labels.used, testID: 'category-filters-condition-used' },
  ];

  return (
    <View style={styles.row}>
      {options.map((option) => {
        const active = value === option.id;
        return (
          <Pressable
            key={option.id}
            testID={option.testID}
            onPress={() => onChange(option.id)}
            style={[styles.button, active && styles.buttonActive]}
          >
            <Typography weight='medium' style={[styles.text, active && styles.textActive]}>{option.label}</Typography>
          </Pressable>
        );
      })}
    </View>
  );
});

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: s(6) },
  button: {
    flex: 1,
    height: vs(32),
    borderRadius: s(8),
    backgroundColor: '#ececec',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonActive: { backgroundColor: '#3b3b3b' },
  text: { color: '#2b2b2b',fontSize: 14,lineHeight: 16 },
  textActive: { color: '#fff' },
});

