export type ChatCategoryItem = {
  id: string;
  label: string;
};

export type ChatCategoriesModalScreenProps = {
  visible: boolean;
  closeLabel?: string;
  showCloseButton?: boolean;
  items: ChatCategoryItem[];
  isLoading?: boolean;
  errorText?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  retryLabel?: string;
  onRetry?: () => void;
  onClose: () => void;
  onSelect: (id: string) => void;
};

export type ChatCategoriesModalProps = {
  visible: boolean;
  closeLabel?: string;
  showCloseButton?: boolean;
  items: ChatCategoryItem[];
  isLoading?: boolean;
  errorText?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  retryLabel?: string;
  onRetry?: () => void;
  onClose: () => void;
  onSelect: (id: string) => void;
};
