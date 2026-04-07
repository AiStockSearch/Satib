import React from 'react';
import { StyleSheet, View } from 'react-native';
import { SettingsFormCheckboxRow } from '@/components/Molecules/SettingsFormCheckboxRow';
import { SmoothToggleSwitch } from '@/components/Molecules/SmoothToggleSwitch';
import { Typography } from '@/components/Typography';
import {
  PROCESSOR_MANUFACTURER_OPTIONS,
  PROCESSOR_MODEL_OPTIONS,
} from '@/screens/CategoryFilters/CategoryFilters.constants';
import type { FilterSectionItemId } from '@/screens/CategoryFilters/CategoryFilters.sections';
import { FilterSelectField } from '@/components/Molecules/FilterSelectField/FilterSelectField';
import { NumericRangeInputs } from '@/components/Molecules/NumericRangeInputs/NumericRangeInputs';
import { ConditionSegmentedControl } from '@/components/Molecules/ConditionSegmentedControl/ConditionSegmentedControl';
import { FilterAccordionBlock } from '@/components/Organisms/FilterAccordionBlock';
import { PriceFilterBlock } from '@/components/Organisms/PriceFilterBlock/PriceFilterBlock';
import { ProcessorAccordionBlock } from '@/components/Organisms/ProcessorAccordionBlock/ProcessorAccordionBlock';
import type { CategoryFiltersViewProps } from '@/screens/CategoryFilters/CategoryFilters.types';
import { s } from '@/utils/scale';

type RenderContext = {
  vm: CategoryFiltersViewProps['vm'];
  diagonalOptions: string[];
  values: CategoryFiltersViewProps['values'];
  isDiagonalExpanded: boolean;
  isRatingExpanded: boolean;
  isManufacturerExpanded: boolean;
  isModelExpanded: boolean;
  manufacturerSummary: string;
  modelSummary: string;
  categoryFilterPrimaryTextColor: string;
  onOpenCategorySlot: (slot: 0 | 1 | 2) => void;
  onOpenLocationSourceModal: () => void;
  onSetMinPrice: (value: string) => void;
  onSetMaxPrice: (value: string) => void;
  onSetCondition: (value: 'any' | 'new' | 'used') => void;
  onToggleDiagonalOption: (option: string) => void;
  onToggleDiagonalExpanded: () => void;
  onToggleRatingExpanded: () => void;
  onToggleManufacturerExpanded: () => void;
  onToggleModelExpanded: () => void;
  onOpenManufacturerModal: () => void;
  onOpenModelModal: () => void;
  onSetSelectedManufacturers: (value: string[]) => void;
  onSetSelectedModels: (value: string[]) => void;
  onSetRatingFrom: (value: string) => void;
  onSetRatingTo: (value: string) => void;
  onSetExchangeEnabled: (value: boolean) => void;
};

type RendererRegistry = Record<FilterSectionItemId, () => React.JSX.Element>;

export function createCategoryFiltersItemRenderers(ctx: RenderContext): RendererRegistry {
  const {
    vm,
    diagonalOptions,
    values,
    isDiagonalExpanded,
    isRatingExpanded,
    isManufacturerExpanded,
    isModelExpanded,
    manufacturerSummary,
    modelSummary,
    categoryFilterPrimaryTextColor,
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
  } = ctx;
  const {
    categoryPath,
    categoryLegacyDisplay,
    selectedLocation,
    minPrice,
    maxPrice,
    condition,
    selectedDiagonals,
    selectedManufacturers,
    selectedModels,
    ratingFrom,
    ratingTo,
    exchangeEnabled,
  } = values;

  const categoryPrimaryValue =
    (categoryPath[0]?.title ?? categoryLegacyDisplay) || vm.categorySelectPlaceholder;
  const subcategoryValue =
    categoryPath.length > 1
      ? categoryPath[categoryPath.length - 1]!.title
      : vm.categorySelectPlaceholder;
  const showRefineRow = categoryPath.length > 2;
  const refineValue =
    showRefineRow
      ? categoryPath
          .slice(1, -1)
          .map((s) => s.title)
          .join(' · ')
      : '';
  const subcategoryDisabled = categoryPath.length < 1;

  return {
    category: () => (
      <View style={styles.rowBlock}>
        <FilterSelectField
          label={vm.categoryLabel}
          value={categoryPrimaryValue}
          testID='category-filters-select-category'
          onPress={() => onOpenCategorySlot(0)}
        />
        <FilterSelectField
          label={vm.subcategoryRowLabel}
          value={subcategoryValue}
          testID='category-filters-select-subcategory'
          disabled={subcategoryDisabled}
          onPress={() => onOpenCategorySlot(1)}
        />
        {showRefineRow ? (
          <FilterSelectField
            label={vm.refineCategoryRowLabel}
            value={refineValue || vm.categorySelectPlaceholder}
            testID='category-filters-select-refine'
            onPress={() => onOpenCategorySlot(2)}
          />
        ) : null}
      </View>
    ),
    location: () => (
      <View style={styles.rowBlock}>
        <FilterSelectField
          label={vm.locationLabel}
          value={selectedLocation}
          testID='category-filters-select-location'
          onPress={onOpenLocationSourceModal}
        />
      </View>
    ),
    price: () => (
      <View style={styles.rowBlock}>
        <PriceFilterBlock
          label={vm.priceLabel}
          minPrice={minPrice}
          maxPrice={maxPrice}
          onSetMinPrice={onSetMinPrice}
          onSetMaxPrice={onSetMaxPrice}
        />
      </View>
    ),
    condition: () => (
      <View style={styles.rowBlock}>
        <Typography weight='light' style={styles.label}>
          {vm.conditionLabel}
        </Typography>
        <ConditionSegmentedControl
          value={condition}
          labels={{ any: vm.anyConditionLabel, new: vm.newConditionLabel, used: vm.usedConditionLabel }}
          onChange={onSetCondition}
        />
      </View>
    ),
    diagonal: () => (
      <View style={styles.rowBlock}>
        <FilterAccordionBlock
          expanded={isDiagonalExpanded}
          title={vm.diagonalLabel}
          collapsedSubtitle={
            selectedDiagonals.length > 0 ? selectedDiagonals.join(', ') : undefined
          }
          toggleTestID='category-filters-diagonal-toggle'
          onToggle={onToggleDiagonalExpanded}
        >
          <View style={styles.diagonalCheckboxList}>
            {diagonalOptions.map((option) => (
              <SettingsFormCheckboxRow
                key={option}
                testID={`category-filters-diagonal-${option}`}
                label={option}
                checked={selectedDiagonals.includes(option)}
                onToggle={() => onToggleDiagonalOption(option)}
              />
            ))}
          </View>
        </FilterAccordionBlock>
      </View>
    ),
    manufacturer: () => (
      <View style={styles.rowBlock}>
        <ProcessorAccordionBlock
          expanded={isManufacturerExpanded}
          title={vm.processorManufacturerLabel}
          summary={manufacturerSummary}
          toggleTestID='category-filters-manufacturer-toggle'
          openModalTestID='category-filters-manufacturer-open-modal'
          selectedItems={PROCESSOR_MANUFACTURER_OPTIONS.filter((option) =>
            selectedManufacturers.includes(option.id)
          )}
          onToggle={onToggleManufacturerExpanded}
          onOpenModal={onOpenManufacturerModal}
          onRemoveItem={(id) =>
            onSetSelectedManufacturers(selectedManufacturers.filter((item) => item !== id))
          }
        />
      </View>
    ),
    model: () => (
      <View style={styles.rowBlock}>
        <ProcessorAccordionBlock
          expanded={isModelExpanded}
          title={vm.processorModelLabel}
          summary={modelSummary}
          toggleTestID='category-filters-model-toggle'
          openModalTestID='category-filters-model-open-modal'
          selectedItems={PROCESSOR_MODEL_OPTIONS.filter((option) => selectedModels.includes(option.id))}
          onToggle={onToggleModelExpanded}
          onOpenModal={onOpenModelModal}
          onRemoveItem={(id) => onSetSelectedModels(selectedModels.filter((item) => item !== id))}
        />
      </View>
    ),
    rating: () => (
      <View style={styles.rowBlock}>
        <FilterAccordionBlock
          expanded={isRatingExpanded}
          title={vm.ratingLabel}
          collapsedSubtitle={`${ratingFrom} — ${ratingTo}`}
          toggleTestID='category-filters-rating-toggle'
          onToggle={onToggleRatingExpanded}
        >
          <NumericRangeInputs
            minTestID='category-filters-rating-from'
            maxTestID='category-filters-rating-to'
            minValue={ratingFrom}
            maxValue={ratingTo}
            minPlaceholder={vm.ratingFromLabel}
            maxPlaceholder={vm.ratingToLabel}
            onSetMin={onSetRatingFrom}
            onSetMax={onSetRatingTo}
          />
        </FilterAccordionBlock>
      </View>
    ),
    exchange: () => (
      <View style={styles.rowBlock}>
        <View style={styles.switchRow}>
          <Typography
            weight='light'
            style={[styles.label, { color: categoryFilterPrimaryTextColor }]}
          >
            {vm.exchangeLabel}
          </Typography>
          <SmoothToggleSwitch
            testID='category-filters-exchange-switch'
            value={exchangeEnabled}
            onValueChange={onSetExchangeEnabled}
          />
        </View>
      </View>
    ),
  };
}

const styles = StyleSheet.create({
  rowBlock: { paddingTop: s(20), gap: s(8) },
  label: { fontSize: 16, lineHeight: 18 },
  diagonalCheckboxList: { gap: s(4), paddingTop: s(2),paddingLeft: s(12) },
  switchRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
});

