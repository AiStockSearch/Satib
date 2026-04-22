import type {
  CategoryFiltersMapPickerViewModel,
  MapFocusPulse,
  MapMarkerSyncPulse,
  MapRegionFitPulse,
} from './CategoryFiltersMapPicker.types';
import type { MapLatLngBounds, MapPinFlowMode, MapPinSearchStage } from '@/core/maps/fabric';
import type { MapMarkerCardStackVm } from '@/core/maps/fabric';
import type { MapPickerListingPin } from './components/CategoryFiltersMapPickerMapCanvas/CategoryFiltersMapPickerMapCanvas.types';
import type { MapPickerListing } from './data/mapPickerListings';
import type { PinNearestLimit } from '@/core/maps/fabric';

export type MapFallbackCenter = { latitude: number; longitude: number };

export type CategoryFiltersMapPickerViewProps = {
  vm: CategoryFiltersMapPickerViewModel;
  topBarCityLabel: string;
  topBarDistrictLabel: string;
  topBarActiveFiltersCount: number;
  topBarBackAccessibilityLabel: string;
  onTopBarPressFilters: () => void;
  topBarInputValue: string;
  topBarInputPlaceholder: string;
  topBarInputEditable: boolean;
  topBarActiveMode: MapPinFlowMode;
  topBarSearchStage: MapPinSearchStage;
  topBarFilterAccessibilityLabel: string;
  onTopBarChangeQuery: (value: string) => void;
  onTopBarSubmitQuery: () => void;
  onTopBarPressBack: () => void;
  mapModeModalVisible: boolean;
  hideTopBarFilter?: boolean;
  onCloseMapModeModal: () => void;
  onSelectMapMode: (mode: MapPinFlowMode) => void;
  citySearchQuery: string;
  citySearchPlaceholder: string;
  citySearchApplyLabel: string;
  onChangeCitySearchQuery: (value: string) => void;
  onApplyCitySearch: () => void;
  cityOptions: string[];
  districtOptions: string[];
  onPickCity: (city: string) => void;
  onPickDistrict: (district: string) => void;
  lat: string;
  lng: string;
  address: string;
  mapFallbackCenter: MapFallbackCenter;
  mapFocusPulse: MapFocusPulse | null;
  mapMarkerSyncPulse: MapMarkerSyncPulse | null;
  mapRegionFitPulse: MapRegionFitPulse | null;
  mapProviderHint?: string;
  onMyLocationPress: () => void | Promise<void>;
  zoomAnchor: { latitude: number; longitude: number } | null;
  hideCoordinateFields: boolean;
  hideAddressField: boolean;
  onChangeLat: (v: string) => void;
  onChangeLng: (v: string) => void;
  onChangeAddress: (v: string) => void;
  onBlurCoordinateFields: () => void;
  onPickPreset: (lat: string, lng: string, address: string) => void;
  onPickCityCenter: () => void;
  onViewportBoundsCommit: (bounds: MapLatLngBounds) => void;
  exploreTitle: string;
  exploreOpenPillLabel: string;
  nearestLimit: PinNearestLimit;
  nearestOptions: ReadonlyArray<PinNearestLimit>;
  onChangeNearestLimit: (limit: PinNearestLimit) => void;
  exploreListings: MapPickerListing[];
  exploreSearchQuery: string;
  onChangeExploreSearchQuery: (q: string) => void;
  focusedListingPinId: string | null;
  onFocusNextPin: () => void;
  onFocusPrevPin: () => void;
  onSelectListingPin: (pinId: string) => void;
  listingPins: ReadonlyArray<MapPickerListingPin>;
  markerCardStack: MapMarkerCardStackVm;
  onMarkerCardIndexChange: (index: number) => void;
  onSave: () => void;
  onCancel: () => void;
};
