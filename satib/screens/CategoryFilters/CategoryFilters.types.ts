import type { ListingWizardCategoryNode, ListingWizardCategorySegment } from '@/features/listing-wizard';
import type { CategoryFiltersInitialValues } from '@/utils/searchFilters';
import type { ApplyPayloadInput } from '@/screens/CategoryFilters/utils/categoryFiltersViewUtils';

export type CategoryFiltersFormValues = Omit<ApplyPayloadInput, 'selectedCategory'> & {
  categoryPath: ListingWizardCategorySegment[];
  categoryLegacyDisplay: string;
  locationCountryId: string;
  locationDistrictId: string;
};

export type CategoryFiltersViewModel = {
  title: string;
  clearLabel: string;
  categorySelectionClearLabel: string;
  applyLabel: string;
  categoryLabel: string;
  subcategoryRowLabel: string;
  refineCategoryRowLabel: string;
  categorySelectPlaceholder: string;
  categoryModalSlot0Title: string;
  categoryModalSlot1Title: string;
  categoryModalSlot2Title: string;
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
  locationCountryRowLabel: string;
  locationDistrictRowLabel: string;
  categorySearchPlaceholder: string;
  categoryTreeErrorTitle: string;
  modalCloseLabel: string;
};

export type CategoryFiltersViewProps = {
  vm: CategoryFiltersViewModel;
  diagonalOptions: string[];
  values: CategoryFiltersFormValues;
  isDiagonalExpanded: boolean;
  isRatingExpanded: boolean;
  isManufacturerExpanded: boolean;
  isModelExpanded: boolean;
  manufacturerSummary: string;
  modelSummary: string;
  onOpenCategorySlot: (slot: 0 | 1 | 2) => void;
  onOpenLocationCountryModal: () => void;
  onOpenLocationDistrictModal: () => void;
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

export type CategoryFiltersSlotBlockedReason = 'need_category' | 'need_depth';

export type CategoryFiltersWrapperProps = {
  vm: CategoryFiltersViewModel;
  categoryTreeRoot: ListingWizardCategoryNode | null;
  categoryTreeLoading: boolean;
  categoryTreeError: boolean;
  onCategoryTreeRetry: () => void;
  diagonalOptions: string[];
  initialValues: CategoryFiltersInitialValues;
  pickedMap:
    | {
        lat: number;
        lng: number;
        address: string;
        source: 'webview';
      }
    | undefined;
  onOpenMapPicker: (source: 'webview', current: { address: string; lat: string; lng: string }) => void;
  onMapSourceSelected: (source: 'list' | 'geolocation' | 'webview') => void;
  onClose: () => void;
  onApplyDraft: (payload: ApplyPayloadInput) => void;
  onClear: () => void;
  onCategorySlotBlocked: (reason: CategoryFiltersSlotBlockedReason) => void;
};
