import { useTheme } from '@shopify/restyle';
import { SymbolView } from 'expo-symbols';
import React, { memo, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { s } from '@/utils/scale';
import { categoryFiltersMapPickerTopBarStyles as styles } from './CategoryFiltersMapPickerTopBar.styles';
import type { CategoryFiltersMapPickerTopBarProps } from './CategoryFiltersMapPickerTopBar.types';

export const CategoryFiltersMapPickerTopBar = memo(function CategoryFiltersMapPickerTopBar({
  cityLabel,
  districtLabel,
  districtPlaceholder,
  activeFiltersCount,
  backAccessibilityLabel,
  onPressBack,
  onPressCity,
  onPressDistrict,
  onPressFilters,
}: CategoryFiltersMapPickerTopBarProps) {
  const { colors } = useTheme<AppRestyleTheme>();
  const showDistrict = districtLabel.trim().length > 0;
  const themed = useMemo(
    () =>
      StyleSheet.create({
        backBtn: {
          backgroundColor: colors.mapPickerChromeSurfaceStrong,
          borderColor: colors.mapPickerChromeBorder,
        },
        regionSplit: {
          backgroundColor: colors.mapPickerChromeSurfaceStrong,
          borderColor: colors.mapPickerChromeBorder,
        },
        districtPart: {
          borderLeftColor: colors.mapPickerChromeBorder,
        },
        cityText: {
          color: colors.mapPickerTextPrimary,
        },
        districtText: {
          color: colors.mapPickerTextPrimary,
        },
        districtPlaceholder: {
          color: colors.mapPickerTextMuted,
        },
        filterBtn: {
          backgroundColor: colors.mapPickerChromeSurfaceStrong,
          borderColor: colors.mapPickerChromeBorder,
        },
        badge: {
          backgroundColor: colors.mapPickerAccentDanger,
        },
        badgeText: {
          color: colors.mapPickerAccentDangerOn,
        },
      }),
    [colors]
  );

  return (
    <View style={styles.wrap} testID='category-map-picker-top-bar'>
      <Pressable
        accessibilityRole='button'
        accessibilityLabel={backAccessibilityLabel}
        testID='category-map-picker-back'
        style={[styles.backBtn, themed.backBtn]}
        onPress={onPressBack}
      >
        <SymbolView
          name={{ ios: 'chevron.left', android: 'arrow_back', web: 'arrow_back' }}
          size={s(18)}
          tintColor={colors.mapPickerAccentPrimary}
        />
      </Pressable>
      <View style={[styles.regionSplit, themed.regionSplit]}>
        <Pressable
          accessibilityRole='button'
          testID='category-map-picker-city'
          style={styles.cityPart}
          onPress={onPressCity}
        >
          <Typography variant='body' numberOfLines={1} style={[styles.cityText, themed.cityText]}>
            {cityLabel}
          </Typography>
        </Pressable>
        <Pressable
          accessibilityRole='button'
          testID='category-map-picker-district'
          style={[styles.districtPart, themed.districtPart]}
          onPress={onPressDistrict}
        >
          <Typography
            variant='body'
            numberOfLines={1}
            style={
              showDistrict
                ? [styles.districtText, themed.districtText]
                : [styles.districtPlaceholder, themed.districtPlaceholder]
            }
          >
            {showDistrict ? districtLabel : districtPlaceholder}
          </Typography>
        </Pressable>
      </View>
      <Pressable
        accessibilityRole='button'
        testID='category-map-picker-open-filters'
        style={[styles.filterBtn, themed.filterBtn]}
        onPress={onPressFilters}
      >
        <SymbolView
          name={{ ios: 'slider.horizontal.3', android: 'tune', web: 'tune' }}
          size={s(18)}
          tintColor={colors.mapPickerTextSecondary}
        />
        {activeFiltersCount > 0 ? (
          <View style={[styles.badge, themed.badge]} accessibilityElementsHidden>
            <Typography variant='caption' style={[styles.badgeText, themed.badgeText]}>
              {String(activeFiltersCount > 99 ? 99 : activeFiltersCount)}
            </Typography>
          </View>
        ) : null}
      </Pressable>
    </View>
  );
});
