import { useTheme } from '@shopify/restyle';
import React, { memo, useMemo } from 'react';
import { Pressable, SectionList, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLingui } from '@lingui/react';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { createCategoryFiltersItemRenderers } from '@/screens/CategoryFilters/CategoryFilters.itemRenderers';
import { CATEGORY_FILTERS_SECTIONS, type FilterSectionItem } from '@/screens/CategoryFilters/CategoryFilters.sections';
import { s, vs } from '@/utils/scale';
import { AppHeader } from '@/wrapper/AppHeader';
import type { CategoryFiltersViewProps } from './CategoryFilters.types';

export const CategoryFiltersView = memo(function CategoryFiltersView({
  vm,
  diagonalOptions,
  values,
  isDiagonalExpanded,
  isRatingExpanded,
  isManufacturerExpanded,
  isModelExpanded,
  manufacturerSummary,
  modelSummary,
  onOpenCategorySlot,
  onOpenLocationSourceModal,
  onSetMinPrice,
  onSetMaxPrice,
  onSetCondition,
  onToggleDiagonalOption,
  onToggleDiagonalExpanded,
  onToggleRatingExpanded,
  onToggleManufacturerExpanded,
  onToggleModelExpanded,
  onOpenManufacturerModal,
  onOpenModelModal,
  onSetSelectedManufacturers,
  onSetSelectedModels,
  onSetRatingFrom,
  onSetRatingTo,
  onSetExchangeEnabled,
  onClose,
  onApply,
  onClear,
}: CategoryFiltersViewProps) {
  const { i18n } = useLingui();
  const insets = useSafeAreaInsets();
  const theme = useTheme<AppRestyleTheme>();

  const {
    // keep values object stable for renderer registry deps
  } = values;

  const screenStyles = useMemo(
    () =>
      StyleSheet.create({
        screen: { flex: 1, backgroundColor: theme.colors.settingsScreenCanvas },
        contentContainer: {
          paddingHorizontal: s(16),
          paddingBottom: s(120),
          gap: s(2),
        },
        footer: {
          position: 'absolute',
          left: s(0),
          right: s(0),
          bottom: s(0),
          backgroundColor: theme.colors.settingsScreenCanvas,
          paddingHorizontal: s(16),
          paddingTop: s(10),
        },
        applyButton: {
          minHeight: vs(44),
          borderRadius: s(10),
          backgroundColor: theme.colors.ctaPrimaryBg,
          alignItems: 'center',
          justifyContent: 'center',
        },
        applyLabel: { color: theme.colors.ctaPrimaryLabel },
      }),
    [theme.colors]
  );

  const sections = useMemo<Array<{ title: string; data: FilterSectionItem[] }>>(
    () => CATEGORY_FILTERS_SECTIONS,
    []
  );

  const renderers = useMemo(
    () =>
      createCategoryFiltersItemRenderers({
        vm,
        diagonalOptions,
        values,
        isDiagonalExpanded,
        isRatingExpanded,
        isManufacturerExpanded,
        isModelExpanded,
        manufacturerSummary,
        modelSummary,
        categoryFilterPrimaryTextColor: theme.colors.categoryFilterPrimaryText,
        onOpenCategorySlot,
        onOpenLocationSourceModal,
        onSetMinPrice,
        onSetMaxPrice,
        onSetCondition,
        onToggleDiagonalOption,
        onToggleDiagonalExpanded,
        onToggleRatingExpanded,
        onToggleManufacturerExpanded,
        onToggleModelExpanded,
        onOpenManufacturerModal,
        onOpenModelModal,
        onSetSelectedManufacturers,
        onSetSelectedModels,
        onSetRatingFrom,
        onSetRatingTo,
        onSetExchangeEnabled,
      }),
    [
      vm,
      diagonalOptions,
      values,
      isDiagonalExpanded,
      isRatingExpanded,
      isManufacturerExpanded,
      isModelExpanded,
      manufacturerSummary,
      modelSummary,
      theme.colors.categoryFilterPrimaryText,
      onOpenCategorySlot,
      onOpenLocationSourceModal,
      onSetMinPrice,
      onSetMaxPrice,
      onSetCondition,
      onToggleDiagonalOption,
      onToggleDiagonalExpanded,
      onToggleRatingExpanded,
      onToggleManufacturerExpanded,
      onToggleModelExpanded,
      onOpenManufacturerModal,
      onOpenModelModal,
      onSetSelectedManufacturers,
      onSetSelectedModels,
      onSetRatingFrom,
      onSetRatingTo,
      onSetExchangeEnabled,
    ]
  );

  return (
    <View style={screenStyles.screen} testID='category-filters-screen'>
      <AppHeader
        title={vm.title}
        mode='title'
        canGoBack={true}
        rightActions={[
          {
            key: 'category-filters-clear',
            accessibilityLabel: 'reset',
            icon: { ios: 'arrow.counterclockwise', android: 'refresh', web: 'refresh' },
            onPress: onClear,
          },
        ]}
        onPressBack={onClose}
      />

      <SectionList
        testID='category-filters-section-list'
        sections={sections}
        extraData={i18n.locale}
        keyExtractor={(item) => item.id}
        renderSectionHeader={() => null}
        stickySectionHeadersEnabled={false}
        contentContainerStyle={screenStyles.contentContainer}
        renderItem={({ item }) => renderers[item.id]()}
      />

      <View style={[screenStyles.footer, { paddingBottom: insets.bottom + s(8) }]}>
        <Pressable testID='category-filters-apply' style={screenStyles.applyButton} onPress={onApply}>
          <Typography variant='t' weight='semibold' style={screenStyles.applyLabel}>
            {vm.applyLabel}
          </Typography>
        </Pressable>
      </View>
    </View>
  );
});
