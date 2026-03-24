export type SortSelectOption = {
  id: string;
  label: string;
};

export type SortSelectWithSearchProps = {
  title: string;
  value: string;
  options: SortSelectOption[];
  selectedId: string;
  onSelect: (id: string) => void;
  testIDPrefix?: string;
};
