import type { SortSelectOption } from '@/components/Molecules/SortSelectWithSearch';

export type AdvertisementScreenFilterBarProps = {
  filterLabel: string;
  filterDescription: string;
  sortOptions: SortSelectOption[];
  selectedSortId: string;
  onSelectSorting: (id: string) => void;
  /** Текущий запрос (показываем кратко у иконки). */
  titleSearchValue: string;
  /** Открыть модалку поиска по названию. */
  onPressOpenTitleSearch: () => void;
};
