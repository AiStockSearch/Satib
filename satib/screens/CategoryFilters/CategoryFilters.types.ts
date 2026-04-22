import type { ListingWizardCategoryNode, ListingWizardCategorySegment } from '@/features/listing-wizard';
import type { CategoryFiltersInitialValues } from '@/utils/searchFilters';
import type { ApplyPayloadInput } from '@/screens/CategoryFilters/utils/categoryFiltersViewUtils';
import type { LocationDistrictOption } from '@/screens/CategoryFilters/utils/categoryFiltersLocationRegions';
import type { AdsRegionsTreeItemDto } from '@/api/ads/ads.types';
import type { VehicleKind } from '@/api/ads/vehicleAttributes.types';
import type { VehicleCascadeCopy, VehicleResolvedKeys } from '@/features/vehicle-attributes';
import type { TextFieldScrollMeta } from '@/components/Molecules/AppTextField/useTextFieldAutoScroll';
import type { DynamicFieldSchema } from '@/screens/CategoryFilters/domain/dynamicAttributesSchema';

/** Индексы элемента в `SectionList` для `scrollToLocation`. */
export type CategoryFiltersSectionListItemLayout = {
  sectionIndex: number;
  itemIndex: number;
};

/** Привязка текстовых полей к автоскроллу списка фильтров (внутренний контракт экрана). */
export type CategoryFiltersTextFieldScrollBinding = {
  registerField: (id: string, meta: TextFieldScrollMeta) => void;
  scheduleFocusScroll: (id: string) => void;
};

export type CategoryFiltersFormValues = Omit<ApplyPayloadInput, 'selectedCategory'> & {
  categoryPath: ListingWizardCategorySegment[];
  categoryLegacyDisplay: string;
  locationCountryId: string;
  locationDistrictId: string;
  dynamicAttributes: Record<string, unknown>;
  /** Список для строки «Район» и модалки (статика RU/KZ + API для UZ/TJ). */
  locationDistrictRows: LocationDistrictOption[];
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
  locationCountryClearA11y: string;
  locationDistrictClearA11y: string;
  categorySearchPlaceholder: string;
  categoryTreeErrorTitle: string;
  modalCloseLabel: string;
  vehicleCascade: VehicleCascadeCopy;
  vehiclePickSearchPlaceholder: string;
  vehicleApplyLabel: string;
};

export type CategoryFiltersViewProps = {
  vm: CategoryFiltersViewModel;
  diagonalOptions: string[];
  values: CategoryFiltersFormValues;
  effectiveSchema: DynamicFieldSchema[];
  isDiagonalExpanded: boolean;
  isRatingExpanded: boolean;
  isManufacturerExpanded: boolean;
  isModelExpanded: boolean;
  manufacturerSummary: string;
  modelSummary: string;
  onOpenCategorySlot: (slot: 0 | 1 | 2) => void;
  onOpenLocationCountryModal: () => void;
  onOpenLocationDistrictModal: () => void;
  onClearLocationCountry: () => void;
  onClearLocationDistrict: () => void;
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
  onSetDynamicAttribute: (fieldKey: string, value: unknown) => void;
  onOpenDynamicAttributeModal: (fieldKey: string) => void;
  /** Каскад транспортных атрибутов (вид → год → марка → модель). */
  vehicleCascadeEnabled?: boolean;
  vehicleCascade?: {
    keys: VehicleResolvedKeys;
    kind: VehicleKind | null;
    yearValue: string;
    makeValue: string;
    modelValue: string;
    onOpenKind: () => void;
    onOpenYear: () => void;
    onOpenMake: () => void;
    onOpenModel: () => void;
    onSelectKind: (kind: VehicleKind) => void;
    onSelectYear: (value: string) => void;
    onSelectMake: (value: string) => void;
    onSelectModel: (value: string) => void;
  };
  onClose: () => void;
  onApply: () => void;
  onClear: () => void;
};

/** View props without screen-level actions — used by SectionList item renderers. */
export type CategoryFiltersItemRenderersContext = Omit<
  CategoryFiltersViewProps,
  'onClose' | 'onApply' | 'onClear'
> & {
  textFieldScroll?: CategoryFiltersTextFieldScrollBinding;
};

export type CategoryFiltersSlotBlockedReason = 'need_category' | 'need_depth';

export type CategoryFiltersWrapperProps = {
  vm: CategoryFiltersViewModel;
  locale: string;
  categoryTreeRoot: ListingWizardCategoryNode | null;
  categoryTreeLoading: boolean;
  categoryTreeError: boolean;
  onCategoryTreeRetry: () => void;
  adsRegionsTree: AdsRegionsTreeItemDto[] | undefined;
  adsRegionsTreeLoading: boolean;
  adsRegionsTreeError: boolean;
  onAdsRegionsTreeRetry: () => void;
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
