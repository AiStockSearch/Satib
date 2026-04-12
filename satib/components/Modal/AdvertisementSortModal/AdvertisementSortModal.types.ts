import type { SortChoiceOption } from '@/components/Feature/sort';

export type AdvertisementSortModalProps = {
  visible: boolean;
  options: SortChoiceOption[];
  selectedId?: string;
  onSelect: (id: string) => void;
  onClose: () => void;
  testIDPrefix?: string;
};

