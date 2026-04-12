import type { SortSelectOption } from '@/components/Feature/sort';

export type { SortSelectOption };

/**
 * @deprecated Use **SortingModal** / **SearchableListModal** + Feature builders (`@/components/Feature/sort`).
 * Kept for **Cosmos** fixture only until the fixture is removed or rewired.
 */
export type SortSelectWithSearchProps = {
  title: string;
  value: string;
  options: SortSelectOption[];
  selectedId: string;
  onSelect: (id: string) => void;
  testIDPrefix?: string;
};
