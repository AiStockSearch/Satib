import { useCallback, useReducer } from 'react';
import type { CategoryFiltersInitialValues, MapSource } from '@/utils/searchFilters';

export type MultiSelectModalType = 'manufacturer' | 'model' | null;

export type CategoryFiltersState = {
  selectedCategory: string;
  selectedLocation: string;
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
  categoryModalVisible: boolean;
  locationModalVisible: boolean;
  locationSourceModalVisible: boolean;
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
        source: 'yandex' | 'webview';
        fallbackLocation: string;
      };
    };

export function createCategoryFiltersState(initialValues: CategoryFiltersInitialValues): CategoryFiltersState {
  return {
    selectedCategory: initialValues.category,
    selectedLocation: initialValues.location,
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
    categoryModalVisible: false,
    locationModalVisible: false,
    locationSourceModalVisible: false,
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
      pickedMap: { lat: number; lng: number; address: string; source: 'yandex' | 'webview' } | undefined,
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
