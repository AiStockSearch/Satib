import type { MapPickerMockListing } from '../../data/mapPickerMockListings';

export type CategoryFiltersMapPickerExploreSheetProps = {
  /** inline — в потоке экрана; modal — поверх карты */
  presentation: 'inline' | 'modal';
  /** Для modal: видимость */
  visible?: boolean;
  onRequestClose?: () => void;
  title: string;
  expandHint: string;
  searchPlaceholder: string;
  searchQuery: string;
  onChangeSearchQuery: (q: string) => void;
  listings: MapPickerMockListing[];
  expandedId: string | null;
  onToggleExpanded: (id: string) => void;
};
