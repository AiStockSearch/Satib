import React, { memo } from 'react';
import { Pressable, View } from 'react-native';
import { Typography } from '@/components/Typography';
import type { CategoryFiltersMapPickerScreenFooterProps } from './CategoryFiltersMapPickerScreenFooter.types';

export const CategoryFiltersMapPickerScreenFooter = memo(function CategoryFiltersMapPickerScreenFooter({
  styles,
  paddingBottom,
  cancelLabel,
  saveLabel,
  onCancel,
  onSave,
}: CategoryFiltersMapPickerScreenFooterProps) {
  return (
    <View style={[styles.actions, { paddingBottom }]}>
      <Pressable
        accessibilityRole='button'
        testID='category-map-picker-cancel'
        style={styles.actionSecondary}
        onPress={onCancel}
      >
        <Typography variant='body' style={styles.actionSecondaryLabel}>
          {cancelLabel}
        </Typography>
      </Pressable>
      <Pressable
        accessibilityRole='button'
        testID='category-map-picker-save'
        style={styles.actionPrimary}
        onPress={onSave}
      >
        <Typography variant='body' style={styles.actionPrimaryLabel}>
          {saveLabel}
        </Typography>
      </Pressable>
    </View>
  );
});
