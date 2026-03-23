import React, { useEffect } from 'react';
import { SearchableListModalConnected } from '@/components/Modal/SearchableListModal';
import { useCategoryFiltersState } from '@/screens/CategoryFilters/hooks/useCategoryFiltersState';
import { buildSelectedLabelsSummary } from '@/screens/CategoryFilters/utils/categoryFiltersViewUtils';
import {
  getLocationSourceItems,
  getSelectedIdsByLabel,
} from '@/screens/CategoryFilters/utils/categoryFiltersWrapperSelectors';
import { resolveMapSourceSelection } from '@/screens/CategoryFilters/utils/categoryFiltersSourceResolver';
import {
  CATEGORY_OPTIONS,
  LOCATION_OPTIONS,
  PROCESSOR_MANUFACTURER_OPTIONS,
  PROCESSOR_MODEL_OPTIONS,
} from '@/screens/CategoryFilters/CategoryFilters.constants';
import type { CategoryFiltersWrapperProps } from './CategoryFilters.types';
import { CategoryFiltersView } from './CategoryFilters.screen';

export function CategoryFiltersWrapper({
  vm,
  diagonalOptions,
  initialValues,
  pickedMap,
  onOpenMapPicker,
  onMapSourceSelected,
  onClose,
  onApplyDraft,
  onClear,
}: CategoryFiltersWrapperProps) {
  const { state, update, reset, applyPickedMap } = useCategoryFiltersState(initialValues);

  useEffect(() => {
    applyPickedMap(pickedMap, vm.selectedLocation);
  }, [applyPickedMap, pickedMap, vm.selectedLocation]);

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

  return (
    <>
      <CategoryFiltersView
        vm={vm}
        diagonalOptions={diagonalOptions}
        values={{
          selectedCategory: state.selectedCategory,
          selectedLocation: state.selectedLocation,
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
        }}
        isDiagonalExpanded={state.isDiagonalExpanded}
        isRatingExpanded={state.isRatingExpanded}
        isManufacturerExpanded={state.isManufacturerExpanded}
        isModelExpanded={state.isModelExpanded}
        manufacturerSummary={manufacturerSummary}
        modelSummary={modelSummary}
        onOpenCategoryModal={() => update({ categoryModalVisible: true })}
        onOpenLocationSourceModal={() => update({ locationSourceModalVisible: true })}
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
            selectedCategory: state.selectedCategory,
            selectedLocation: state.selectedLocation,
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

      <SearchableListModalConnected
        visible={state.categoryModalVisible}
        onClose={() => update({ categoryModalVisible: false })}
        mode='single'
        searchEnabled={false}
        title={vm.categoryLabel}
        closeLabel='Закрыть'
        items={CATEGORY_OPTIONS}
        selectedIds={getSelectedIdsByLabel(CATEGORY_OPTIONS, state.selectedCategory)}
        onSubmitSelection={(payload) => {
          const selected = CATEGORY_OPTIONS.find((x) => x.id === payload.selectedIds[0]);
          if (selected) update({ selectedCategory: selected.label });
        }}
      />

      <SearchableListModalConnected
        visible={state.locationSourceModalVisible}
        onClose={() => update({ locationSourceModalVisible: false })}
        mode='single'
        searchEnabled={false}
        title={vm.locationLabel}
        closeLabel='Закрыть'
        items={getLocationSourceItems({
          selectedLocation: state.selectedLocation,
          byGeolocationLabel: vm.byGeolocationLabel,
          chooseOnYandexMapLabel: vm.chooseOnYandexMapLabel,
          chooseInWebViewMapLabel: vm.chooseInWebViewMapLabel,
        })}
        onSubmitSelection={(payload) => {
          const effect = resolveMapSourceSelection(payload.selectedIds[0]);
          if (effect.type === 'open-location-list') {
            onMapSourceSelected('list');
            update({ locationModalVisible: true, mapSource: 'list' });
            return;
          }
          if (effect.type === 'set-geolocation') {
            onMapSourceSelected('geolocation');
            update({ selectedLocation: vm.byGeolocationLabel, mapSource: 'geolocation' });
            return;
          }
          onMapSourceSelected(effect.source);
          onOpenMapPicker(effect.source, {
            address: state.selectedLocation,
            lat: state.mapLat,
            lng: state.mapLng,
          });
        }}
      />

      <SearchableListModalConnected
        visible={state.locationModalVisible}
        onClose={() => update({ locationModalVisible: false })}
        mode='single'
        title={vm.locationLabel}
        closeLabel='Закрыть'
        items={LOCATION_OPTIONS}
        selectedIds={getSelectedIdsByLabel(LOCATION_OPTIONS, state.selectedLocation)}
        onSubmitSelection={(payload) => {
          const selected = LOCATION_OPTIONS.find((x) => x.id === payload.selectedIds[0]);
          if (selected) update({ selectedLocation: selected.label });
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
