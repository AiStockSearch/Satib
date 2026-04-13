import type { AddressSearchSuggestion } from '@/features/listing-wizard';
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
  copy: MapsSelectWizardCopy;
  markerAccessibilityHint: string;
  myLocationAccessibilityLabel: string;
};

