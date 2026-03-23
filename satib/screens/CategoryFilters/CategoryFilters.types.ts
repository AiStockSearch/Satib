import type { CategoryFiltersInitialValues } from '@/utils/searchFilters';
import type { ApplyPayloadInput } from '@/screens/CategoryFilters/utils/categoryFiltersViewUtils';

export type CategoryFiltersViewModel = {
  title: string;
  clearLabel: string;
  applyLabel: string;
  categoryLabel: string;
  locationLabel: string;
  priceLabel: string;
  conditionLabel: string;
  anyConditionLabel: string;
  newConditionLabel: string;
  usedConditionLabel: string;
  diagonalLabel: string;
  processorManufacturerLabel: string;
  processorManufacturerPlaceholder: string;
  processorModelLabel: string;
  processorModelPlaceholder: string;
  ratingLabel: string;
  ratingFromLabel: string;
  ratingToLabel: string;
  exchangeLabel: string;
  chooseOnYandexMapLabel: string;
  chooseInWebViewMapLabel: string;
  byGeolocationLabel: string;
  selectedCategory: string;
  selectedLocation: string;
};

export type CategoryFiltersViewProps = {
  vm: CategoryFiltersViewModel;
  diagonalOptions: string[];
  values: ApplyPayloadInput;
  isDiagonalExpanded: boolean;
  isRatingExpanded: boolean;
  isManufacturerExpanded: boolean;
  isModelExpanded: boolean;
  manufacturerSummary: string;
  modelSummary: string;
  onOpenCategoryModal: () => void;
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
  onClose: () => void;
  onApply: () => void;
  onClear: () => void;
};

export type CategoryFiltersWrapperProps = {
  vm: CategoryFiltersViewModel;
  diagonalOptions: string[];
  initialValues: CategoryFiltersInitialValues;
  pickedMap:
    | {
        lat: number;
        lng: number;
        address: string;
        source: 'yandex' | 'webview';
      }
    | undefined;
  onOpenMapPicker: (source: 'yandex' | 'webview', current: { address: string; lat: string; lng: string }) => void;
  onMapSourceSelected: (source: 'list' | 'geolocation' | 'yandex' | 'webview') => void;
  onClose: () => void;
  onApplyDraft: (payload: ApplyPayloadInput) => void;
  onClear: () => void;
};
