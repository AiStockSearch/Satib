import type {
  CategoryFiltersMapPickerViewModel,
  MapFocusPulse,
  MapMarkerSyncPulse,
  MapRegionFitPulse,
} from './CategoryFiltersMapPicker.types';
import type { MapPickerListingPin } from './components/CategoryFiltersMapPickerMapCanvas/CategoryFiltersMapPickerMapCanvas.types';
import type { MapPickerMockListing } from './data/mapPickerMockListings';
import type { MapLatLngBounds } from './utils/mapBoundsUtils';

export type MapFallbackCenter = { latitude: number; longitude: number };

export type CategoryFiltersMapPickerViewProps = {
  vm: CategoryFiltersMapPickerViewModel;
  topBarCityLabel: string;
  topBarDistrictLabel: string;
  topBarActiveFiltersCount: number;
  topBarBackAccessibilityLabel: string;
  onTopBarPressFilters: () => void;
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
  useYandexMap: boolean;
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
  exploreListings: MapPickerMockListing[];
  exploreSearchQuery: string;
  onChangeExploreSearchQuery: (q: string) => void;
  listingPins: ReadonlyArray<MapPickerListingPin>;
  onSave: () => void;
  onCancel: () => void;
};
