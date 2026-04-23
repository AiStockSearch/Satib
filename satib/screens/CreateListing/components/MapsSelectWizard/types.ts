import type { AddressSearchSuggestion, ListingWizardManualAddressForm } from '@/features/listing-wizard';
import type React from 'react';

export type MapsSelectWizardMapProps = {
  markerLatitude: number | null;
  markerLongitude: number | null;
  onPickCoordinate: (latitude: number, longitude: number) => void;
  onMyLocationPress: () => void;
  markerAccessibilityHint: string;
  myLocationAccessibilityLabel: string;
  mapTestID?: string;
  myLocationTestID?: string;
  topOverlay?: React.ReactNode;
};

export type MapsSelectWizardCopy = {
  searchPlaceholder: string;
  searchAccessibilityLabel: string;
  addressModalTitle: string;
  addressModalSubtitle: string;
  addressFieldPostal: string;
  addressFieldRegion: string;
  addressFieldCity: string;
  addressFieldDistrict: string;
  addressFieldStreet: string;
  addressFieldHouse: string;
  /** Под полем «Дом» при попытке отправить форму без номера дома. */
  addressFieldHouseRequired: string;
  addressModalSubmitLabel: string;
  addressModalCancelLabel: string;
  addressModalCloseLabel: string;
  addressModalGeocodeNotFound: string;
  addressModalGeocodeEmpty: string;
  openAddressEditorAccessibilityLabel: string;
};

export type MapsSelectWizardProps = {
  searchQuery: string;
  onSearchQueryChange: (q: string) => void;
  suggestions: AddressSearchSuggestion[];
  searchLoading: boolean;
  onSelectSuggestion: (item: AddressSearchSuggestion) => void;
  markerLatitude: number | null;
  markerLongitude: number | null;
  onMapPickCoordinate: (latitude: number, longitude: number) => void;
  onMyLocationPress: () => void;
  onApplyManualAddress: (form: ListingWizardManualAddressForm) => void;
  addressForm: ListingWizardManualAddressForm;
  onSubmitManualAddressToMap: (form: ListingWizardManualAddressForm) => Promise<boolean>;
  manualAddressSubmitLoading: boolean;
  manualAddressSubmitError: string | null;
  onClearManualAddressMapSubmitError: () => void;
  copy: MapsSelectWizardCopy;
  markerAccessibilityHint: string;
  myLocationAccessibilityLabel: string;
};
