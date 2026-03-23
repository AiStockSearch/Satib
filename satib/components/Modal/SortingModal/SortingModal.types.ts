export type SortingOptionItem = {
  id: string;
  label: string;
};

export type SortingModalScreenProps = {
  visible: boolean;
  title: string;
  closeLabel: string;
  options: SortingOptionItem[];
  onClose: () => void;
  onSelect: (id: string) => void;
};

export type SortingModalProps = {
  visible: boolean;
  onClose: () => void;
  onSelect: (id: string) => void;
  title?: string;
  closeLabel?: string;
  options?: SortingOptionItem[];
};
