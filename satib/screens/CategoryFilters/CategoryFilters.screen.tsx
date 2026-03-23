import React, { memo, useMemo } from 'react';
import { Pressable, SectionList, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { View as ThemedView } from '@/components/Themed';
import { Typography } from '@/components/Typography';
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
  onOpenCategoryModal,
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
  const insets = useSafeAreaInsets();

  const {
    // keep values object stable for renderer registry deps
  } = values;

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
        onOpenCategoryModal,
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
      onOpenCategoryModal,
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
    <ThemedView
      style={styles.screen}
      testID='category-filters-screen'
      lightColor='#f3f3f3'
      darkColor='#000'
    >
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
        keyExtractor={(item) => item.id}
        renderSectionHeader={() => null}
        stickySectionHeadersEnabled={false}
        contentContainerStyle={styles.contentContainer}
        renderItem={({ item }) => renderers[item.id]()}
      />

      <View style={[styles.footer, { paddingBottom: insets.bottom + s(8) }]}>
        <Pressable testID='category-filters-apply' style={styles.applyButton} onPress={onApply}>
          <Typography variant='t' weight='semibold' style={styles.applyLabel}>
            {vm.applyLabel}
          </Typography>
        </Pressable>
      </View>

    </ThemedView>
  );
});

const styles = StyleSheet.create({
  screen: { flex: 1 },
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
    backgroundColor: '#f3f3f3',
    paddingHorizontal: s(16),
    paddingTop: s(10),
  },
  applyButton: {
    minHeight: vs(44),
    borderRadius: s(10),
    backgroundColor: '#4ea6e9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  applyLabel: { color: '#fff' },
});
