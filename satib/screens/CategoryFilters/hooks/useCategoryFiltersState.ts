import { useCallback, useReducer } from 'react';
import type { ListingWizardCategorySegment } from '@/features/listing-wizard';
import type { CategoryFiltersInitialValues, MapSource } from '@/utils/searchFilters';
import {
  inferLocationIdsFromLabel,
  resolveRegionSlug,
} from '@/screens/CategoryFilters/utils/categoryFiltersLocationRegions';

export type MultiSelectModalType = 'manufacturer' | 'model' | null;

export type CategoryFiltersCategoryModalSlot = 0 | 1 | 2;

export type CategoryFiltersState = {
  categoryPath: ListingWizardCategorySegment[];
  /** Подпись из сохранённого `filters.category`, пока пользователь не выбрал узел в дереве. */
  categoryLegacyDisplay: string;
  selectedLocation: string;
  locationCountryId: string;
  locationDistrictId: string;
  /** Slug региона для поиска (актуально для пунктов из `GET /ads/regions/tree`). */
  locationSearchRegionSlug: string;
  minPrice: string;
  maxPrice: string;
  condition: 'any' | 'new' | 'used';
  selectedDiagonals: string[];
  isDiagonalExpanded: boolean;
  isRatingExpanded: boolean;
  isManufacturerExpanded: boolean;
  isModelExpanded: boolean;
  selectedManufacturers: string[];
  selectedModels: string[];
  ratingFrom: string;
  ratingTo: string;
  exchangeEnabled: boolean;
  mapSource: MapSource;
  mapLat: string;
  mapLng: string;
  mapAddress: string;
  dynamicAttributes: Record<string, unknown>;
  categoryModalSlot: CategoryFiltersCategoryModalSlot | null;
  locationCountryModalVisible: boolean;
  locationDistrictModalVisible: boolean;
  multiSelectModalType: MultiSelectModalType;
};

type CategoryFiltersStateAction =
  | { type: 'patch'; payload: Partial<CategoryFiltersState> }
  | { type: 'reset'; payload: CategoryFiltersInitialValues }
  | {
      type: 'applyPickedMap';
      payload: {
        lat: number;
        lng: number;
        address: string;
        source: 'webview';
        fallbackLocation: string;
      };
    };

export function createCategoryFiltersDefaultInitialValues(
  initialValues: CategoryFiltersInitialValues
): CategoryFiltersInitialValues {
  return {
    ...initialValues,
    category: '',
    categoryPath: [],
    location: '',
    locationCountryId: '',
    locationDistrictId: '',
    locationSearchRegionSlug: '',
    minPrice: '',
    maxPrice: '',
    condition: 'any',
    diagonal: [],
    processorManufacturers: [],
    processorModels: [],
    ratingFrom: '0',
    ratingTo: '10',
    exchangeEnabled: false,
    mapSource: 'list',
    mapLat: '',
    mapLng: '',
    mapAddress: '',
    dynamicAttributes: {},
  };
}

export function createCategoryFiltersState(initialValues: CategoryFiltersInitialValues): CategoryFiltersState {
  const path = initialValues.categoryPath ?? [];
  const hasPath = path.length > 0;
  const inferred = inferLocationIdsFromLabel(initialValues.location);
  const countryId = initialValues.locationCountryId || inferred.countryId;
  const districtId = initialValues.locationDistrictId || inferred.districtId;
  return {
    categoryPath: path,
    categoryLegacyDisplay: hasPath ? '' : (initialValues.category?.trim() ?? ''),
    selectedLocation: initialValues.location,
    locationCountryId: countryId,
    locationDistrictId: districtId,
    locationSearchRegionSlug:
      (initialValues.locationSearchRegionSlug ?? '').trim() ||
      resolveRegionSlug(countryId, districtId) ||
      '',
    minPrice: initialValues.minPrice,
    maxPrice: initialValues.maxPrice,
    condition: initialValues.condition,
    selectedDiagonals: initialValues.diagonal,
    isDiagonalExpanded: false,
    isRatingExpanded: false,
    isManufacturerExpanded: true,
    isModelExpanded: false,
    selectedManufacturers: initialValues.processorManufacturers,
    selectedModels: initialValues.processorModels,
    ratingFrom: initialValues.ratingFrom,
    ratingTo: initialValues.ratingTo,
    exchangeEnabled: initialValues.exchangeEnabled,
    mapSource: initialValues.mapSource,
    mapLat: initialValues.mapLat,
    mapLng: initialValues.mapLng,
    mapAddress: initialValues.mapAddress,
    dynamicAttributes: initialValues.dynamicAttributes ?? {},
    categoryModalSlot: null,
    locationCountryModalVisible: false,
    locationDistrictModalVisible: false,
    multiSelectModalType: null,
  };
}

export function categoryFiltersStateReducer(
  state: CategoryFiltersState,
  action: CategoryFiltersStateAction
): CategoryFiltersState {
  if (action.type === 'patch') {
    return { ...state, ...action.payload };
  }

  if (action.type === 'reset') {
    return createCategoryFiltersState(action.payload);
  }

  return {
    ...state,
    mapSource: action.payload.source,
    mapLat: String(action.payload.lat),
    mapLng: String(action.payload.lng),
    mapAddress: action.payload.address,
    selectedLocation: action.payload.address || action.payload.fallbackLocation,
    locationCountryId: '',
    locationDistrictId: '',
    locationSearchRegionSlug: '',
  };
}

export function useCategoryFiltersState(initialValues: CategoryFiltersInitialValues) {
  const [state, dispatch] = useReducer(
    categoryFiltersStateReducer,
    initialValues,
    createCategoryFiltersState
  );

  const update = useCallback((payload: Partial<CategoryFiltersState>) => {
    dispatch({ type: 'patch', payload });
  }, []);

  const reset = useCallback((nextInitialValues: CategoryFiltersInitialValues) => {
    dispatch({ type: 'reset', payload: nextInitialValues });
  }, []);

  const applyPickedMap = useCallback(
    (
      pickedMap: { lat: number; lng: number; address: string; source: 'webview' } | undefined,
      fallbackLocation: string
    ) => {
      if (!pickedMap) return;
      dispatch({
        type: 'applyPickedMap',
        payload: {
          ...pickedMap,
          fallbackLocation,
        },
      });
    },
    []
  );

  return { state, update, reset, applyPickedMap };
}
