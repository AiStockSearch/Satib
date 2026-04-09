import type { SortSelectOption } from '@/components/Molecules/SortSelectWithSearch';

export type AdvertisementSortModalProps = {
  visible: boolean;
  options: SortSelectOption[];
  selectedId?: string;
  onSelect: (id: string) => void;
  onClose: () => void;
  testIDPrefix?: string;
};

