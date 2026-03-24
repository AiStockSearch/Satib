import type { SortSelectOption } from '@/components/Molecules/SortSelectWithSearch';

export type AdvertisementScreenFilterBarProps = {
  filterLabel: string;
  filterDescription: string;
  sortOptions: SortSelectOption[];
  selectedSortId: string;
  onSelectSorting: (id: string) => void;
  onPressSearch: () => void;
};
