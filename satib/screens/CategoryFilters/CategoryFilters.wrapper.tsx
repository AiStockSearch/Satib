import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import type { VehicleKind } from '@/api/ads/vehicleAttributes.types';
import { categoriesApi } from '@/api/categories';
import {
  applyVehicleSelectionPatch,
  omitVehicleKeysFromDynamicSchema,
  resolveVehicleFieldKeysFromDynamicSchema,
  useVehicleCascadeSearchableModal,
  type VehicleCascadeModalSlot,
} from '@/features/vehicle-attributes';
import { getMergedLocationDistrictOptions } from '@/screens/CategoryFilters/utils/buildLocationDistrictOptionsFromAdsTree';
import type { ListingWizardCategorySegment } from '@/features/listing-wizard';
import { CategoryTreeSearchModalConnected } from '@/components/Modal/CategoryTreeSearchModal';
import { SearchableListModalConnected } from '@/components/Modal/SearchableListModal';
import { useCategoryFiltersState } from '@/screens/CategoryFilters/hooks/useCategoryFiltersState';
import { pruneDynamicAttributes } from '@/screens/CategoryFilters/domain/pruneDynamicAttributes';
import {
  mapCategorySchemaToDynamicFields,
  resolveEffectiveDynamicSchema,
} from '@/screens/CategoryFilters/domain/resolveEffectiveDynamicSchema';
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

function areDynamicAttributesEqual(
  left: Record<string, unknown>,
  right: Record<string, unknown>,
): boolean {
  const leftEntries = Object.entries(left);
  const rightEntries = Object.entries(right);
  if (leftEntries.length !== rightEntries.length) return false;

  return leftEntries.every(([key, value]) => Object.is(value, right[key]));
}

export function CategoryFiltersWrapper({
  vm,
  locale,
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
  const [dynamicAttributeModalFieldKey, setDynamicAttributeModalFieldKey] = useState<string | null>(null);
  const [vehicleKind, setVehicleKind] = useState<VehicleKind | null>(null);
  const [vehicleModalSlot, setVehicleModalSlot] = useState<VehicleCascadeModalSlot | null>(null);
  const leafCategoryId = state.categoryPath[state.categoryPath.length - 1]?.id ?? '';

  const categorySchemaQuery = useQuery({
    queryKey: ['category-filters', 'dynamic-schema', leafCategoryId, locale],
    enabled: leafCategoryId.length > 0,
    queryFn: () => categoriesApi.getCategorySchema({ id: leafCategoryId, lang: locale }),
    staleTime: 30 * 60 * 1000,
    retry: 1,
  });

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

  const effectiveSchema = useMemo(() => {
    const backendFields = mapCategorySchemaToDynamicFields(categorySchemaQuery.data?.schema, locale);
    return resolveEffectiveDynamicSchema({
      leafCategoryId,
      categoryPathTitles: state.categoryPath.map((segment) => segment.title),
      categoryLegacyDisplay: state.categoryLegacyDisplay,
      backendFields,
    });
  }, [
    categorySchemaQuery.data?.schema,
    leafCategoryId,
    locale,
    state.categoryLegacyDisplay,
    state.categoryPath,
  ]);

  const vehicleKeys = useMemo(
    () => resolveVehicleFieldKeysFromDynamicSchema(effectiveSchema),
    [effectiveSchema],
  );
  const vehicleCascadeEnabled = Boolean(vehicleKeys);
  const effectiveSchemaForUi = useMemo(
    () => (vehicleKeys ? omitVehicleKeysFromDynamicSchema(effectiveSchema, vehicleKeys) : effectiveSchema),
    [effectiveSchema, vehicleKeys],
  );

  useEffect(() => {
    setVehicleKind(null);
    setVehicleModalSlot(null);
  }, [leafCategoryId]);

  useEffect(() => {
    if (!vehicleCascadeEnabled) {
      setVehicleKind(null);
      setVehicleModalSlot(null);
    }
  }, [vehicleCascadeEnabled]);

  useEffect(() => {
    const prunedDynamicAttributes = pruneDynamicAttributes(state.dynamicAttributes, effectiveSchema);
    if (!areDynamicAttributesEqual(prunedDynamicAttributes, state.dynamicAttributes)) {
      update({ dynamicAttributes: prunedDynamicAttributes });
    }
  }, [effectiveSchema, state.dynamicAttributes, update]);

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

  const clearAllFilters = useCallback(() => {
    update({
      categoryPath: [],
      categoryLegacyDisplay: '',
      selectedLocation: '',
      locationCountryId: '',
      locationDistrictId: '',
      locationSearchRegionSlug: '',
      minPrice: '',
      maxPrice: '',
      condition: 'any',
      selectedDiagonals: [],
      selectedManufacturers: [],
      selectedModels: [],
      ratingFrom: '0',
      ratingTo: '10',
      exchangeEnabled: false,
      mapSource: 'list',
      mapLat: '',
      mapLng: '',
      mapAddress: '',
      dynamicAttributes: {},
      categoryModalSlot: null,
      locationCountryModalVisible: false,
      locationDistrictModalVisible: false,
      multiSelectModalType: null,
      isDiagonalExpanded: false,
      isRatingExpanded: false,
      isManufacturerExpanded: true,
      isModelExpanded: false,
    });
    setVehicleKind(null);
    setVehicleModalSlot(null);
    setDynamicAttributeModalFieldKey(null);
  }, [update]);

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

  const dynamicModalField = useMemo(
    () =>
      effectiveSchemaForUi.find(
        (field) =>
          field.key === dynamicAttributeModalFieldKey &&
          (field.type === 'select' || field.type === 'multi-select')
      ) ?? null,
    [dynamicAttributeModalFieldKey, effectiveSchemaForUi],
  );

  const stringifyDyn = useCallback((v: unknown) => {
    if (v == null) return '';
    if (typeof v === 'string') return v;
    if (typeof v === 'number' && Number.isFinite(v)) return String(v);
    return '';
  }, []);

  const vehicleCascadeHandlers = useMemo(() => {
    if (!vehicleKeys) return undefined;
    return {
      keys: vehicleKeys,
      kind: vehicleKind,
      yearValue: stringifyDyn(state.dynamicAttributes[vehicleKeys.yearKey]),
      makeValue: stringifyDyn(state.dynamicAttributes[vehicleKeys.makeKey]),
      modelValue: stringifyDyn(state.dynamicAttributes[vehicleKeys.modelKey]),
      onOpenKind: () => setVehicleModalSlot('kind'),
      onOpenYear: () => setVehicleModalSlot('year'),
      onOpenMake: () => setVehicleModalSlot('make'),
      onOpenModel: () => setVehicleModalSlot('model'),
      onSelectKind: (k: VehicleKind) => {
        setVehicleKind(k);
        update({
          dynamicAttributes: applyVehicleSelectionPatch({
            keys: vehicleKeys,
            attrs: state.dynamicAttributes as Record<string, unknown>,
            action: { type: 'setKind' },
          }),
        });
      },
      onSelectYear: (value: string) => {
        update({
          dynamicAttributes: applyVehicleSelectionPatch({
            keys: vehicleKeys,
            attrs: state.dynamicAttributes as Record<string, unknown>,
            action: { type: 'setYear', value },
          }),
        });
      },
      onSelectMake: (value: string) => {
        update({
          dynamicAttributes: applyVehicleSelectionPatch({
            keys: vehicleKeys,
            attrs: state.dynamicAttributes as Record<string, unknown>,
            action: { type: 'setMake', value },
          }),
        });
      },
      onSelectModel: (value: string) => {
        update({
          dynamicAttributes: applyVehicleSelectionPatch({
            keys: vehicleKeys,
            attrs: state.dynamicAttributes as Record<string, unknown>,
            action: { type: 'setModel', value },
          }),
        });
      },
    };
  }, [state.dynamicAttributes, stringifyDyn, update, vehicleKeys, vehicleKind]);

  const closeVehicleModal = useCallback(() => setVehicleModalSlot(null), []);

  const vehicleCascadeModalProps = useVehicleCascadeSearchableModal({
    slot: vehicleKeys ? vehicleModalSlot : null,
    kind: vehicleKind,
    yearValue: vehicleKeys ? stringifyDyn(state.dynamicAttributes[vehicleKeys.yearKey]) : '',
    makeValue: vehicleKeys ? stringifyDyn(state.dynamicAttributes[vehicleKeys.makeKey]) : '',
    modelValue: vehicleKeys ? stringifyDyn(state.dynamicAttributes[vehicleKeys.modelKey]) : '',
    copy: vm.vehicleCascade,
    closeLabel: vm.modalCloseLabel,
    submitLabel: vm.vehicleApplyLabel,
    searchPlaceholder: vm.vehiclePickSearchPlaceholder,
    onClose: closeVehicleModal,
    onSelectKind: (k) => {
      vehicleCascadeHandlers?.onSelectKind(k);
    },
    onSelectYear: (value) => {
      vehicleCascadeHandlers?.onSelectYear(value);
    },
    onSelectMake: (value) => {
      vehicleCascadeHandlers?.onSelectMake(value);
    },
    onSelectModel: (value) => {
      vehicleCascadeHandlers?.onSelectModel(value);
    },
  });

  const dynamicModalItems = useMemo(
    () =>
      (dynamicModalField?.options ?? []).map((option) => ({
        id: option.id,
        label: option.label,
      })),
    [dynamicModalField],
  );

  const dynamicModalSelectedIds = useMemo(() => {
    if (!dynamicModalField) return [];
    const value = state.dynamicAttributes[dynamicModalField.key];
    if (dynamicModalField.type === 'multi-select') {
      return Array.isArray(value) ? value.filter((entry): entry is string => typeof entry === 'string') : [];
    }
    return typeof value === 'string' && value.length > 0 ? [value] : [];
  }, [dynamicModalField, state.dynamicAttributes]);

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
          dynamicAttributes: state.dynamicAttributes,
          locationDistrictRows,
        }}
        effectiveSchema={effectiveSchemaForUi}
        vehicleCascadeEnabled={vehicleCascadeEnabled}
        vehicleCascade={vehicleCascadeHandlers}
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
        onSetDynamicAttribute={(fieldKey, value) =>
          update({
            dynamicAttributes: {
              ...state.dynamicAttributes,
              [fieldKey]: value,
            },
          })
        }
        onOpenDynamicAttributeModal={(fieldKey) => setDynamicAttributeModalFieldKey(fieldKey)}
        onClose={onClose}
        onClear={() => {
          clearAllFilters();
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
            dynamicAttributes: state.dynamicAttributes,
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
          const districtRows = getMergedLocationDistrictOptions(row.id, adsRegionsTree);
          const defaultDistrict = districtRows[0];
          const defaultLocationLabel = defaultDistrict
            ? formatStructuredLocationLabel(row.id, defaultDistrict.id, districtRows)
            : '';
          update({
            locationCountryModalVisible: false,
            locationCountryId: row.id,
            locationDistrictId: defaultDistrict?.id ?? '',
            locationSearchRegionSlug: defaultDistrict?.regionSlug ?? '',
            selectedLocation: defaultLocationLabel,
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

      <SearchableListModalConnected
        visible={dynamicModalField != null}
        onClose={() => setDynamicAttributeModalFieldKey(null)}
        mode={dynamicModalField?.type === 'multi-select' ? 'multi' : 'single'}
        title={dynamicModalField?.label ?? ''}
        closeLabel={vm.modalCloseLabel}
        submitLabel='Готово'
        searchEnabled={dynamicModalItems.length > 8}
        items={dynamicModalItems}
        selectedIds={dynamicModalSelectedIds}
        onSubmitSelection={(payload) => {
          if (!dynamicModalField) return;
          const nextValue =
            dynamicModalField.type === 'multi-select'
              ? payload.selectedIds
              : (payload.selectedIds[0] ?? '');
          update({
            dynamicAttributes: {
              ...state.dynamicAttributes,
              [dynamicModalField.key]: nextValue,
            },
          });
          setDynamicAttributeModalFieldKey(null);
        }}
      />

      <SearchableListModalConnected {...vehicleCascadeModalProps} />
    </>
  );
}
