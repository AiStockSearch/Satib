import React, { memo } from 'react';
import { Pressable, View } from 'react-native';
import { Typography } from '@/components/Typography';
import type { CategoryFiltersMapPickerExploreOpenPillProps } from './CategoryFiltersMapPickerExploreOpenPill.types';

export const CategoryFiltersMapPickerExploreOpenPill = memo(function CategoryFiltersMapPickerExploreOpenPill({
  styles,
  bottom,
  label,
  onPress,
}: CategoryFiltersMapPickerExploreOpenPillProps) {
  return (
    <View style={[styles.explorePillWrap, { bottom }]} pointerEvents='box-none'>
      <Pressable
        accessibilityRole='button'
        testID='category-map-picker-explore-open'
        style={styles.explorePill}
        onPress={onPress}
      >
        <Typography variant='body' weight='semibold' style={styles.explorePillLabel} numberOfLines={1}>
          {label}
        </Typography>
      </Pressable>
    </View>
  );
});
