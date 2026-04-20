import { useLingui } from '@lingui/react';
import { useTheme } from '@shopify/restyle';
import { memo, useMemo } from 'react';
import { KeyboardAvoidingView, SectionList, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CtaButton } from '@/components/Molecules/CtaButton';
import { createCategoryFiltersItemRenderers } from '@/screens/CategoryFilters/CategoryFilters.itemRenderers';
import { buildCategoryFilterSections, type FilterSectionItem } from '@/screens/CategoryFilters/CategoryFilters.sections';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';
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
        screen: { flex: 1, backgroundColor: colorsConstants.mainColor.background },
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
          backgroundColor: colorsConstants.mainColor.background,
          paddingHorizontal: s(16),
          paddingTop: s(10),
        },
        applyButton: {
          minHeight: vs(44),
          borderRadius: s(10),
          backgroundColor: colorsConstants.external.text,
          alignItems: 'center',
          justifyContent: 'center',
        },
        applyLabel: { color: colorsConstants.mainColor.text },
      }),
    [theme.colors]
  );

  const sections = useMemo<Array<{ title: string; data: FilterSectionItem[] }>>(
    () => buildCategoryFilterSections({ dynamicSchema: effectiveSchema }),
    [effectiveSchema]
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
      }),
    [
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
