export type SortingOptionItem = {
  id: string;
  label: string;
};

export type SortingModalScreenProps = {
  visible: boolean;
  title: string;
  closeLabel?: string;
  showCloseButton?: boolean;
  options: SortingOptionItem[];
  isLoading?: boolean;
  errorText?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  retryLabel?: string;
  onRetry?: () => void;
  onClose: () => void;
  onSelect: (id: string) => void;
};

export type SortingModalProps = {
  visible: boolean;
  onClose: () => void;
  onSelect: (id: string) => void;
  title?: string;
  closeLabel?: string;
  showCloseButton?: boolean;
  options?: SortingOptionItem[];
  isLoading?: boolean;
  errorText?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  retryLabel?: string;
  onRetry?: () => void;
};
