import type { SortSelectOption } from '@/components/Molecules/SortSelectWithSearch';

export type RealEstateSortFilterToolbarProps = {
  sortLabel: string;
  sortDescription: string;
  sortOptions: SortSelectOption[];
  selectedSortId: string;
  filtersLabel: string;
  activeFiltersCount: number;
  onSelectSort: (sortId: string) => void;
  onPressFilters: () => void;
};
