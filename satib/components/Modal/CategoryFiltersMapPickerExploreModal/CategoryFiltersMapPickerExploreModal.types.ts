import type { MapPickerMockListing } from '@/screens/CategoryFiltersMapPicker/data/mapPickerMockListings';

export type CategoryFiltersMapPickerExploreModalProps = {
  visible: boolean;
  onClose: () => void;
  title: string;
  expandHint: string;
  searchPlaceholder: string;
  searchQuery: string;
  onChangeSearchQuery: (q: string) => void;
  listings: MapPickerMockListing[];
  expandedId: string | null;
  onToggleExpanded: (id: string) => void;
};

