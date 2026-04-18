import { useCallback, useEffect, useMemo, useRef } from 'react';
import { getMergedLocationDistrictOptions } from '@/screens/CategoryFilters/utils/buildLocationDistrictOptionsFromAdsTree';
import type { ListingWizardCategorySegment } from '@/features/listing-wizard';
import { CategoryTreeSearchModalConnected } from '@/components/Modal/CategoryTreeSearchModal';
import { SearchableListModalConnected } from '@/components/Modal/SearchableListModal';
import { useCategoryFiltersState } from '@/screens/CategoryFilters/hooks/useCategoryFiltersState';
import {
  buildSelectedLabelsSummary,
  resolveCategoryFilterApplyLabel,
} from '@/screens/CategoryFilters/utils/categoryFiltersViewUtils';
import { PROCESSOR_MANUFACTURER_OPTIONS, PROCESSOR_MODEL_OPTIONS } from '@/screens/CategoryFilters/CategoryFilters.constants';
import {
  LOCATION_COUNTRY_OPTIONS,
  formatStructuredLocationLabel,
} from '@/screens/CategoryFilters/utils/categoryFiltersLocationRegions';
import type { CategoryFiltersWrapperProps } from './CategoryFilters.types';
import { CategoryFiltersView } from './CategoryFilters.screen';

export function CategoryFiltersWrapper({
  vm,
  categoryTreeRoot,
  categoryTreeLoading,
  categoryTreeError,
  onCategoryTreeRetry,
  adsRegionsTree,
  adsRegionsTreeLoading: _adsRegionsTreeLoading,
  adsRegionsTreeError: _adsRegionsTreeError,
  onAdsRegionsTreeRetry: _onAdsRegionsTreeRetry,
  diagonalOptions,
  initialValues,
  pickedMap,
  onOpenMapPicker: _onOpenMapPicker,
  onMapSourceSelected: _onMapSourceSelected,
  onClose,
  onApplyDraft,
  onClear,
  onCategorySlotBlocked,
}: CategoryFiltersWrapperProps) {
  const { state, update, reset, applyPickedMap } = useCategoryFiltersState(initialValues);

  const initialCategorySnapshotKey = useMemo(
    () =>
      JSON.stringify({
        ids: (initialValues.categoryPath ?? []).map((s) => s.id),
        category: initialValues.category,
      }),
    [initialValues.category, initialValues.categoryPath]
  );

  const initialCategorySnapshotKeyRef = useRef<string | null>(null);
  useEffect(() => {
    if (initialCategorySnapshotKeyRef.current === null) {
      initialCategorySnapshotKeyRef.current = initialCategorySnapshotKey;
      return;
    }
    if (initialCategorySnapshotKeyRef.current === initialCategorySnapshotKey) {
      return;
    }
    initialCategorySnapshotKeyRef.current = initialCategorySnapshotKey;
    reset(initialValues);
  }, [initialCategorySnapshotKey, initialValues, reset]);

  useEffect(() => {
    applyPickedMap(pickedMap, vm.selectedLocation);
  }, [applyPickedMap, pickedMap, vm.selectedLocation]);

  const categoryModalInitial1 = useMemo(
    () => state.categoryPath.slice(0, 1),
    [state.categoryPath],
  );
  const categoryModalInitial2 = useMemo(
    () => state.categoryPath.slice(0, 2),
    [state.categoryPath],
  );

  const closeCategoryModal = useCallback(() => {
    update({ categoryModalSlot: null });
  }, [update]);

  const handleCategoryPick = useCallback(
    (path: ListingWizardCategorySegment[]) => {
      update({
        categoryPath: path,
        categoryLegacyDisplay: '',
        categoryModalSlot: null,
      });
    },
    [update],
  );

  const clearLocationCountry = useCallback(() => {
    update({
      locationCountryId: '',
      locationDistrictId: '',
      locationSearchRegionSlug: '',
      selectedLocation: '',
      locationCountryModalVisible: false,
      locationDistrictModalVisible: false,
    });
  }, [update]);

  const clearLocationDistrict = useCallback(() => {
    const row = LOCATION_COUNTRY_OPTIONS.find((c) => c.id === state.locationCountryId);
    const onlyCountry = row?.label?.trim() ?? '';
    update({
      locationDistrictId: '',
      locationSearchRegionSlug: '',
      selectedLocation: onlyCountry,
      locationDistrictModalVisible: false,
    });
  }, [state.locationCountryId, update]);

  const tryOpenCategorySlot = useCallback(
    (slot: 0 | 1 | 2) => {
      if (!categoryTreeRoot || categoryTreeLoading || categoryTreeError) return;
      if (slot === 1 && state.categoryPath.length < 1) {
        onCategorySlotBlocked('need_category');
        return;
      }
      if (slot === 2 && state.categoryPath.length < 3) {
        onCategorySlotBlocked('need_depth');
        return;
      }
      update({ categoryModalSlot: slot });
    },
    [
      categoryTreeError,
      categoryTreeLoading,
      categoryTreeRoot,
      onCategorySlotBlocked,
      state.categoryPath.length,
      update,
    ],
  );

  const manufacturerSummary = buildSelectedLabelsSummary(
    PROCESSOR_MANUFACTURER_OPTIONS,
    state.selectedManufacturers,
    vm.processorManufacturerPlaceholder
  );

  const modelSummary = buildSelectedLabelsSummary(
    PROCESSOR_MODEL_OPTIONS,
    state.selectedModels,
    vm.processorModelPlaceholder
  );

  const locationDistrictRows = useMemo(
    () => getMergedLocationDistrictOptions(state.locationCountryId, adsRegionsTree),
    [adsRegionsTree, state.locationCountryId],
  );

  return (
    <>
      <CategoryFiltersView
        vm={vm}
        diagonalOptions={diagonalOptions}
        values={{
          categoryPath: state.categoryPath,
          categoryLegacyDisplay: state.categoryLegacyDisplay,
          selectedLocation: state.selectedLocation,
          locationCountryId: state.locationCountryId,
          locationDistrictId: state.locationDistrictId,
          minPrice: state.minPrice,
          maxPrice: state.maxPrice,
          condition: state.condition,
          selectedDiagonals: state.selectedDiagonals,
          selectedManufacturers: state.selectedManufacturers,
          selectedModels: state.selectedModels,
          ratingFrom: state.ratingFrom,
          ratingTo: state.ratingTo,
          exchangeEnabled: state.exchangeEnabled,
          mapSource: state.mapSource,
          mapLat: state.mapLat,
          mapLng: state.mapLng,
          mapAddress: state.mapAddress,
          locationDistrictRows,
        }}
        isDiagonalExpanded={state.isDiagonalExpanded}
        isRatingExpanded={state.isRatingExpanded}
        isManufacturerExpanded={state.isManufacturerExpanded}
        isModelExpanded={state.isModelExpanded}
        manufacturerSummary={manufacturerSummary}
        modelSummary={modelSummary}
        onOpenCategorySlot={tryOpenCategorySlot}
        onOpenLocationCountryModal={() => update({ locationCountryModalVisible: true })}
        onOpenLocationDistrictModal={() => update({ locationDistrictModalVisible: true })}
        onClearLocationCountry={clearLocationCountry}
        onClearLocationDistrict={clearLocationDistrict}
        onSetMinPrice={(value) => update({ minPrice: value })}
        onSetMaxPrice={(value) => update({ maxPrice: value })}
        onSetCondition={(value) => update({ condition: value })}
        onToggleDiagonalOption={(option) => {
          const next = state.selectedDiagonals.includes(option)
            ? state.selectedDiagonals.filter((x) => x !== option)
            : [...state.selectedDiagonals, option];
          update({ selectedDiagonals: next });
        }}
        onToggleDiagonalExpanded={() => update({ isDiagonalExpanded: !state.isDiagonalExpanded })}
        onToggleRatingExpanded={() => update({ isRatingExpanded: !state.isRatingExpanded })}
        onToggleManufacturerExpanded={() =>
          update({ isManufacturerExpanded: !state.isManufacturerExpanded })
        }
        onToggleModelExpanded={() => update({ isModelExpanded: !state.isModelExpanded })}
        onOpenManufacturerModal={() => update({ multiSelectModalType: 'manufacturer' })}
        onOpenModelModal={() => update({ multiSelectModalType: 'model' })}
        onSetSelectedManufacturers={(value) => update({ selectedManufacturers: value })}
        onSetSelectedModels={(value) => update({ selectedModels: value })}
        onSetRatingFrom={(value) => update({ ratingFrom: value })}
        onSetRatingTo={(value) => update({ ratingTo: value })}
        onSetExchangeEnabled={(value) => update({ exchangeEnabled: value })}
        onClose={onClose}
        onClear={() => {
          reset(initialValues);
          onClear();
        }}
        onApply={() =>
          onApplyDraft({
            selectedCategory: resolveCategoryFilterApplyLabel(
              state.categoryPath,
              state.categoryLegacyDisplay,
            ),
            selectedCategoryId:
              state.categoryPath.length > 0
                ? state.categoryPath[state.categoryPath.length - 1]!.id
                : '',
            selectedLocation: state.selectedLocation,
            locationCountryId: state.locationCountryId,
            locationDistrictId: state.locationDistrictId,
            locationSearchRegionSlug: state.locationSearchRegionSlug,
            minPrice: state.minPrice,
            maxPrice: state.maxPrice,
            condition: state.condition,
            selectedDiagonals: state.selectedDiagonals,
            selectedManufacturers: state.selectedManufacturers,
            selectedModels: state.selectedModels,
            ratingFrom: state.ratingFrom,
            ratingTo: state.ratingTo,
            exchangeEnabled: state.exchangeEnabled,
            mapSource: state.mapSource,
            mapLat: state.mapLat,
            mapLng: state.mapLng,
            mapAddress: state.mapAddress,
          })
        }
      />

      <CategoryTreeSearchModalConnected
        visible={state.categoryModalSlot === 0}
        onClose={closeCategoryModal}
        title={vm.categoryModalSlot0Title}
        closeLabel={vm.modalCloseLabel}
        searchPlaceholder={vm.categorySearchPlaceholder}
        categoryTreeRoot={categoryTreeRoot}
        initialPrefix={[]}
        completeOn='any'
        onPickComplete={handleCategoryPick}
        treeLoading={categoryTreeLoading}
        errorText={categoryTreeError ? vm.categoryTreeErrorTitle : null}
        onRetry={onCategoryTreeRetry}
        testIDPrefix='category-filters-category-modal-0'
        selectionClearLabel={vm.categorySelectionClearLabel}
        onSelectionClear={() => handleCategoryPick([])}
      />
      <CategoryTreeSearchModalConnected
        visible={state.categoryModalSlot === 1}
        onClose={closeCategoryModal}
        title={vm.categoryModalSlot1Title}
        closeLabel={vm.modalCloseLabel}
        searchPlaceholder={vm.categorySearchPlaceholder}
        categoryTreeRoot={categoryTreeRoot}
        initialPrefix={categoryModalInitial1}
        completeOn='any'
        onPickComplete={handleCategoryPick}
        treeLoading={categoryTreeLoading}
        errorText={categoryTreeError ? vm.categoryTreeErrorTitle : null}
        onRetry={onCategoryTreeRetry}
        testIDPrefix='category-filters-category-modal-1'
        selectionClearLabel={vm.categorySelectionClearLabel}
        onSelectionClear={() => handleCategoryPick(state.categoryPath.slice(0, 1))}
      />
      <CategoryTreeSearchModalConnected
        visible={state.categoryModalSlot === 2}
        onClose={closeCategoryModal}
        title={vm.categoryModalSlot2Title}
        closeLabel={vm.modalCloseLabel}
        searchPlaceholder={vm.categorySearchPlaceholder}
        categoryTreeRoot={categoryTreeRoot}
        initialPrefix={categoryModalInitial2}
        completeOn='any'
        onPickComplete={handleCategoryPick}
        treeLoading={categoryTreeLoading}
        errorText={categoryTreeError ? vm.categoryTreeErrorTitle : null}
        onRetry={onCategoryTreeRetry}
        testIDPrefix='category-filters-category-modal-2'
        selectionClearLabel={vm.categorySelectionClearLabel}
        onSelectionClear={() =>
          handleCategoryPick(
            state.categoryPath.length >= 2
              ? state.categoryPath.slice(0, 2)
              : state.categoryPath.length === 1
                ? state.categoryPath.slice(0, 1)
                : [],
          )
        }
      />

      <SearchableListModalConnected
        visible={state.locationCountryModalVisible}
        onClose={() => update({ locationCountryModalVisible: false })}
        mode='single'
        singleSelectionAllowDeselect
        searchEnabled={false}
        title={vm.locationCountryRowLabel}
        closeLabel={vm.modalCloseLabel}
        items={LOCATION_COUNTRY_OPTIONS}
        selectedIds={state.locationCountryId ? [state.locationCountryId] : []}
        onSubmitSelection={(payload) => {
          if (!payload.selectedIds.length) {
            update({
              locationCountryModalVisible: false,
              locationCountryId: '',
              locationDistrictId: '',
              locationSearchRegionSlug: '',
              selectedLocation: '',
              mapLat: '',
              mapLng: '',
              mapAddress: '',
              mapSource: 'list',
            });
            return;
          }
          const id = payload.selectedIds[0];
          const row = LOCATION_COUNTRY_OPTIONS.find((x) => x.id === id);
          if (!row) return;
          update({
            locationCountryModalVisible: false,
            locationCountryId: row.id,
            locationDistrictId: '',
            locationSearchRegionSlug: '',
            selectedLocation: '',
            mapLat: '',
            mapLng: '',
            mapAddress: '',
            mapSource: 'list',
          });
        }}
      />

      <SearchableListModalConnected
        visible={state.locationDistrictModalVisible}
        onClose={() => update({ locationDistrictModalVisible: false })}
        mode='single'
        singleSelectionAllowDeselect
        searchEnabled={false}
        title={vm.locationDistrictRowLabel}
        closeLabel={vm.modalCloseLabel}
        items={locationDistrictRows}
        selectedIds={state.locationDistrictId ? [state.locationDistrictId] : []}
        onSubmitSelection={(payload) => {
          if (!payload.selectedIds.length) {
            update({
              locationDistrictModalVisible: false,
              locationDistrictId: '',
              locationSearchRegionSlug: '',
              selectedLocation: '',
            });
            return;
          }
          const id = payload.selectedIds[0];
          const selected = locationDistrictRows.find((x) => x.id === id);
          if (!selected) return;
          const label = formatStructuredLocationLabel(
            state.locationCountryId,
            selected.id,
            locationDistrictRows,
          );
          update({
            locationDistrictModalVisible: false,
            locationDistrictId: selected.id,
            locationSearchRegionSlug: selected.regionSlug,
            selectedLocation: label,
          });
        }}
      />

      <SearchableListModalConnected
        visible={state.multiSelectModalType !== null}
        onClose={() => update({ multiSelectModalType: null })}
        mode='multi'
        title={
          state.multiSelectModalType === 'manufacturer'
            ? vm.processorManufacturerLabel
            : vm.processorModelLabel
        }
        closeLabel='Закрыть'
        submitLabel='Готово'
        items={
          state.multiSelectModalType === 'manufacturer'
            ? PROCESSOR_MANUFACTURER_OPTIONS
            : PROCESSOR_MODEL_OPTIONS
        }
        selectedIds={
          state.multiSelectModalType === 'manufacturer'
            ? state.selectedManufacturers
            : state.selectedModels
        }
        onChangeSelection={(ids) => {
          if (state.multiSelectModalType === 'manufacturer') {
            update({ selectedManufacturers: ids });
            return;
          }
          update({ selectedModels: ids });
        }}
      />
    </>
  );
}
