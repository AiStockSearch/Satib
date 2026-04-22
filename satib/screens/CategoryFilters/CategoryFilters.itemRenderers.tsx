import React, { useLayoutEffect } from 'react';
import { StyleSheet, View } from 'react-native';

import { VehicleCascadeBlock } from '@/features/vehicle-attributes';
import { Typography } from '@/components/Typography';
import type { FilterSectionItemId } from '@/screens/CategoryFilters/CategoryFilters.sections';
import { FilterSelectField } from '@/components/Molecules/FilterSelectField/FilterSelectField';
import { AppTextField } from '@/components/Molecules/AppTextField';
import { ConditionSegmentedControl } from '@/components/Molecules/ConditionSegmentedControl/ConditionSegmentedControl';
import { PriceFilterBlock } from '@/components/Organisms/PriceFilterBlock/PriceFilterBlock';
import type {
  CategoryFiltersItemRenderersContext,
  CategoryFiltersSectionListItemLayout,
} from '@/screens/CategoryFilters/CategoryFilters.types';
import type { DynamicFieldSchema } from '@/screens/CategoryFilters/domain/dynamicAttributesSchema';
import {
  LOCATION_COUNTRY_OPTIONS,
  getLocationDistrictOptions,
  inferCountryLabelFromCompoundLocationLine,
  stripCountryPrefixFromDistrictLine,
} from '@/screens/CategoryFilters/utils/categoryFiltersLocationRegions';
import { s } from '@/utils/scale';

type RendererRegistry = Record<
  FilterSectionItemId,
  (layout: CategoryFiltersSectionListItemLayout) => React.JSX.Element
>;

type CategoryFiltersDynamicFieldRowProps = {
  field: DynamicFieldSchema;
  value: unknown;
  onChange: (nextValue: unknown) => void;
  onOpenModal: () => void;
  textFieldScroll?: CategoryFiltersItemRenderersContext['textFieldScroll'];
  sectionListLayout?: CategoryFiltersSectionListItemLayout;
};

function asStringValue(value: unknown): string {
  return typeof value === 'string' ? value : '';
}

function asStringArrayValue(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((entry): entry is string => typeof entry === 'string') : [];
}

function deriveSelectDisplayValue(field: DynamicFieldSchema, value: unknown): string {
  const selectedValue = asStringValue(value);
  if (!selectedValue) return '';
  return field.options?.find((option) => option.id === selectedValue)?.label ?? selectedValue;
}

export function CategoryFiltersDynamicFieldRow({
  field,
  value,
  onChange,
  onOpenModal,
  textFieldScroll,
  sectionListLayout,
}: CategoryFiltersDynamicFieldRowProps): React.JSX.Element {
  const dynamicTextFieldId = `category-filters-dynamic-${field.key}`;

  const registerTextRow = field.type !== 'select' && field.type !== 'multi-select';

  useLayoutEffect(() => {
    if (!registerTextRow || !textFieldScroll || !sectionListLayout) return;
    textFieldScroll.registerField(dynamicTextFieldId, {
      mode: 'sectionList',
      sectionIndex: sectionListLayout.sectionIndex,
      itemIndex: sectionListLayout.itemIndex,
    });
  }, [dynamicTextFieldId, registerTextRow, sectionListLayout, textFieldScroll]);

  const onTextFocus = registerTextRow
    ? () => textFieldScroll?.scheduleFocusScroll(dynamicTextFieldId)
    : undefined;

  if (field.type === 'text') {
    return (
      <AppTextField
        testID={dynamicTextFieldId}
        label={field.label}
        placeholder={field.label}
        value={asStringValue(value)}
        onChangeText={onChange}
        onFocus={onTextFocus}
      />
    );
  }

  if (field.type === 'select') {
    return (
      <FilterSelectField
        label={field.label}
        value={deriveSelectDisplayValue(field, value)}
        testID={`category-filters-dynamic-${field.key}`}
        onPress={onOpenModal}
      />
    );
  }

  if (field.type === 'multi-select') {
    const selectedValues = asStringArrayValue(value);
    const selectedLabels = selectedValues
      .map((selectedId) => field.options?.find((option) => option.id === selectedId)?.label ?? selectedId)
      .filter((label) => label.length > 0);

    return (
      <FilterSelectField
        label={field.label}
        value={selectedLabels.join(', ')}
        testID={`category-filters-dynamic-${field.key}`}
        onPress={onOpenModal}
      />
    );
  }

  return (
    <AppTextField
      testID={dynamicTextFieldId}
      label={field.label}
      placeholder={field.label}
      value={asStringValue(value)}
      onChangeText={onChange}
      onFocus={onTextFocus}
    />
  );
}

export function createCategoryFiltersItemRenderers(
  ctx: CategoryFiltersItemRenderersContext
): RendererRegistry {
  const {
    vm,
    values,
    onOpenCategorySlot,
    onOpenLocationCountryModal,
    onOpenLocationDistrictModal,
    onClearLocationCountry,
    onClearLocationDistrict,
    onSetMinPrice,
    onSetMaxPrice,
    onSetCondition,
    onSetDynamicAttribute,
    onOpenDynamicAttributeModal,
    vehicleCascadeEnabled,
    vehicleCascade,
  } = ctx;
  const {
    categoryPath: categoryPathRaw,
    categoryLegacyDisplay,
    condition: conditionRaw,
    locationCountryId,
    locationDistrictId,
    selectedLocation: selectedLocationRaw,
    minPrice: minPriceRaw,
    maxPrice: maxPriceRaw,
    locationDistrictRows: locationDistrictRowsRaw,
  } = values;

  const categoryPath = categoryPathRaw ?? [];
  const selectedLocation = selectedLocationRaw ?? '';
  const condition = conditionRaw ?? 'any';
  const minPrice = minPriceRaw ?? '';
  const maxPrice = maxPriceRaw ?? '';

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

  const countryLabelFromId = LOCATION_COUNTRY_OPTIONS.find((c) => c.id === locationCountryId)?.label;
  const countryLabelFromLine = inferCountryLabelFromCompoundLocationLine(selectedLocation);
  const countryLabel = countryLabelFromId ?? countryLabelFromLine ?? vm.categorySelectPlaceholder;
  const hasCountrySelection = Boolean(locationCountryId) || Boolean(countryLabelFromLine);

  const districtOptions =
    locationDistrictRowsRaw && locationDistrictRowsRaw.length > 0
      ? locationDistrictRowsRaw
      : getLocationDistrictOptions(locationCountryId);
  const districtStructuredLabel = districtOptions.find((d) => d.id === locationDistrictId)?.label?.trim();
  const districtFallbackLine =
    !locationCountryId && selectedLocation.trim() ? selectedLocation.trim() : '';
  const districtSourceLine =
    (districtStructuredLabel && districtStructuredLabel.length > 0
      ? districtStructuredLabel
      : locationDistrictId && selectedLocation.trim()
        ? selectedLocation.trim()
        : districtFallbackLine) || '';
  const districtValue =
    (districtSourceLine
      ? stripCountryPrefixFromDistrictLine(locationCountryId, districtSourceLine)
      : '') || vm.categorySelectPlaceholder;
  const hasDistrictSelection = Boolean(locationDistrictId);

  const vehicleRenderer: Partial<RendererRegistry> =
    vehicleCascadeEnabled && vehicleCascade
      ? {
          'vehicle-cascade': (_layout) => (
            <View style={styles.rowBlock}>
              <VehicleCascadeBlock
                kind={vehicleCascade.kind}
                yearValue={vehicleCascade.yearValue}
                makeValue={vehicleCascade.makeValue}
                modelValue={vehicleCascade.modelValue}
                onOpenKind={vehicleCascade.onOpenKind}
                onOpenYear={vehicleCascade.onOpenYear}
                onOpenMake={vehicleCascade.onOpenMake}
                onOpenModel={vehicleCascade.onOpenModel}
                copy={vm.vehicleCascade}
              />
            </View>
          ),
        }
      : {};

  const dynamicRenderers = ctx.effectiveSchema.reduce<Partial<RendererRegistry>>((registry, field) => {
    const itemId = `dynamic:${field.key}` as const;
    registry[itemId] = (layout) => (
      <View style={styles.rowBlock}>
        <CategoryFiltersDynamicFieldRow
          field={field}
          value={values.dynamicAttributes[field.key]}
          onChange={(nextValue) => onSetDynamicAttribute(field.key, nextValue)}
          onOpenModal={() => onOpenDynamicAttributeModal(field.key)}
          textFieldScroll={ctx.textFieldScroll}
          sectionListLayout={layout}
        />
      </View>
    );
    return registry;
  }, {});

  return {
    category: (_layout) => (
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
    location: (_layout) => (
      <View style={styles.rowBlock}>
        <FilterSelectField
          label={vm.locationCountryRowLabel}
          value={countryLabel}
          testID='category-filters-select-location-country'
          onPress={onOpenLocationCountryModal}
          onClear={hasCountrySelection ? onClearLocationCountry : undefined}
          clearAccessibilityLabel={vm.locationCountryClearA11y}
        />
        <FilterSelectField
          label={vm.locationDistrictRowLabel}
          value={districtValue}
          testID='category-filters-select-location-district'
          disabled={!locationCountryId && !selectedLocation.trim()}
          onPress={
            locationCountryId ? onOpenLocationDistrictModal : onOpenLocationCountryModal
          }
          onClear={hasDistrictSelection ? onClearLocationDistrict : undefined}
          clearAccessibilityLabel={vm.locationDistrictClearA11y}
        />
      </View>
    ),
    price: (layout) => (
      <View style={styles.rowBlock}>
        <PriceFilterBlock
          label={vm.priceLabel}
          minPrice={minPrice}
          maxPrice={maxPrice}
          onSetMinPrice={onSetMinPrice}
          onSetMaxPrice={onSetMaxPrice}
          showSlider={false}
          textFieldSectionScroll={
            ctx.textFieldScroll
              ? {
                  ...ctx.textFieldScroll,
                  sectionIndex: layout.sectionIndex,
                  itemIndex: layout.itemIndex,
                  minFieldId: 'category-filters-price-min',
                  maxFieldId: 'category-filters-price-max',
                }
              : undefined
          }
        />
      </View>
    ),
    condition: (_layout) => (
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
    diagonal: (_layout) => <></>,
    manufacturer: (_layout) => <></>,
    model: (_layout) => <></>,
    rating: (_layout) => <></>,
    exchange: (_layout) => <></>,
    ...vehicleRenderer,
    ...dynamicRenderers,
  };
}

const styles = StyleSheet.create({
  rowBlock: { paddingTop: s(20), gap: s(8) },
  label: { fontSize: 16, lineHeight: 18 },
});
