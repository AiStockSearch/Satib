import type { MapPickerListing } from '@/screens/CategoryFiltersMapPicker/data/mapPickerListings';

export type CategoryFiltersMapPickerExploreModalProps = {
  visible: boolean;
  onClose: () => void;
  title: string;
  expandHint: string;
  searchPlaceholder: string;
  searchQuery: string;
  onChangeSearchQuery: (q: string) => void;
  listings: MapPickerListing[];
  expandedId: string | null;
  onToggleExpanded: (id: string) => void;
};

