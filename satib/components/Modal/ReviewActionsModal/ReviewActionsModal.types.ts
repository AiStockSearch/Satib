import type { ModalCloseButtonVariant } from '@/components/Molecules/Modal/types';

export type ReviewActionItem = {
  id: string;
  label: string;
  iconName?: string;
};

export type ReviewActionsModalProps = {
  visible: boolean;
  closeLabel?: string;
  showCloseButton?: boolean;
  closeButtonVariant?: ModalCloseButtonVariant;
  actions?: ReviewActionItem[];
  isLoading?: boolean;
  errorText?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  retryLabel?: string;
  onRetry?: () => void;
  onClose: () => void;
  onSelect?: (id: string) => void;
  onSelectAction?: (id: string) => void; // legacy alias
};

export type ReviewActionsModalScreenProps = {
  visible: boolean;
  closeLabel: string;
  showCloseButton?: boolean;
  closeButtonVariant?: ModalCloseButtonVariant;
  actions: ReviewActionItem[];
  isLoading?: boolean;
  errorText?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  retryLabel?: string;
  onRetry?: () => void;
  onClose: () => void;
  onSelect: (id: string) => void;
};
