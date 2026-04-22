import { useLingui } from '@lingui/react';
import { memo, useCallback, useMemo, useRef } from 'react';
import { KeyboardAvoidingView, SectionList, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TAB_BAR_HEIGHT } from '@/components/AppBottomTabs/metrics';
import { useTextFieldAutoScroll } from '@/components/Molecules/AppTextField/useTextFieldAutoScroll';
import { CtaButton } from '@/components/Molecules/CtaButton';
import { createCategoryFiltersItemRenderers } from '@/screens/CategoryFilters/CategoryFilters.itemRenderers';
import { buildCategoryFilterSections, type FilterSectionItem } from '@/screens/CategoryFilters/CategoryFilters.sections';
import { s } from '@/utils/scale';
import { AppHeader } from '@/wrapper/AppHeader';
import { colors as colorsConstants } from '@/constants/Colors';
import type { CategoryFiltersViewProps } from './CategoryFilters.types';
export const CategoryFiltersView = memo(function CategoryFiltersView({
  vm,
  diagonalOptions,
  values,
  effectiveSchema,
  isDiagonalExpanded,
  isRatingExpanded,
  isManufacturerExpanded,
  isModelExpanded,
  manufacturerSummary,
  modelSummary,
  onOpenCategorySlot,
  onOpenLocationCountryModal,
  onOpenLocationDistrictModal,
  onClearLocationCountry,
  onClearLocationDistrict,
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
  onSetDynamicAttribute,
  onOpenDynamicAttributeModal,
  vehicleCascadeEnabled,
  vehicleCascade,
  onClose,
  onApply,
  onClear,
}: CategoryFiltersViewProps) {
  const { i18n } = useLingui();
  const insets = useSafeAreaInsets();
  const listRef = useRef<SectionList<FilterSectionItem, { title: string; data: FilterSectionItem[] }>>(null);

  const scrollToLocation = useCallback(
    (p: { sectionIndex: number; itemIndex: number; viewPosition?: number; animated?: boolean }) => {
      listRef.current?.scrollToLocation(p);
    },
    []
  );

  const autoScroll = useTextFieldAutoScroll({
    scroller: { mode: 'sectionList', scrollToLocation },
    viewPosition: 0.25,
  });

  const textFieldScroll = useMemo(
    () => ({
      registerField: autoScroll.registerField,
      scheduleFocusScroll: (id: string) => {
        setTimeout(() => {
          autoScroll.onFieldFocus(id);
        }, 40);
      },
    }),
    [autoScroll]
  );

  const screenStyles = useMemo(
    () =>
      StyleSheet.create({
        screen: { flex: 1, backgroundColor: colorsConstants.mainColor.background },
        contentContainer: {
          paddingHorizontal: s(16),
          paddingBottom: TAB_BAR_HEIGHT + insets.bottom + s(120),
          gap: s(2),
        },
        footer: {
          position: 'absolute',
          left: s(0),
          right: s(0),
          bottom: TAB_BAR_HEIGHT,
          paddingHorizontal: s(16),
          paddingTop: s(10),
        },
      }),
    [insets.bottom]
  );

  const sections = useMemo<Array<{ title: string; data: FilterSectionItem[] }>>(
    () =>
      buildCategoryFilterSections({
        dynamicSchema: effectiveSchema,
        includeVehicleCascade: Boolean(vehicleCascadeEnabled),
      }),
    [effectiveSchema, vehicleCascadeEnabled]
  );

  const renderers = useMemo(
    () =>
      createCategoryFiltersItemRenderers({
        vm,
        diagonalOptions,
        values,
        effectiveSchema,
        isDiagonalExpanded,
        isRatingExpanded,
        isManufacturerExpanded,
        isModelExpanded,
        manufacturerSummary,
        modelSummary,
        onOpenCategorySlot,
        onOpenLocationCountryModal,
        onOpenLocationDistrictModal,
        onClearLocationCountry,
        onClearLocationDistrict,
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
        onSetDynamicAttribute,
        onOpenDynamicAttributeModal,
        vehicleCascadeEnabled,
        vehicleCascade,
        textFieldScroll,
      }),
    [
      vm,
      diagonalOptions,
      values,
      effectiveSchema,
      vehicleCascade,
      vehicleCascadeEnabled,
      isDiagonalExpanded,
      isRatingExpanded,
      isManufacturerExpanded,
      isModelExpanded,
      manufacturerSummary,
      modelSummary,
      onOpenCategorySlot,
      onOpenLocationCountryModal,
      onOpenLocationDistrictModal,
      onClearLocationCountry,
      onClearLocationDistrict,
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
      onSetDynamicAttribute,
      onOpenDynamicAttributeModal,
      textFieldScroll,
    ]
  );

  return (
    <View style={screenStyles.screen} testID='category-filters-screen'>
      <AppHeader
        title={vm.title}
        mode='title'
        backgroundColor={colorsConstants.mainColor.background}
        actionGlyphTint={colorsConstants.mainColor.text} 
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
      <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
        <>
          <SectionList
            ref={listRef}
            testID='category-filters-section-list'
            sections={sections}
            extraData={i18n.locale}
            keyExtractor={(item) => item.id}
            renderSectionHeader={() => null}
            stickySectionHeadersEnabled={false}
            contentContainerStyle={screenStyles.contentContainer}
            renderItem={({ item, index, section }) => {
              const sectionIndex = sections.indexOf(section);
              return renderers[item.id]({ sectionIndex, itemIndex: index });
            }}
          />
          <View
            testID='category-filters-apply-footer'
            style={[screenStyles.footer, { paddingBottom: insets.bottom + s(8) }]}
          >
            <CtaButton
              label={vm.applyLabel}
              variant='primarySolid'
              onPress={onApply}
            />
          </View>
        </>
      </KeyboardAvoidingView>
    </View>
  );
});
