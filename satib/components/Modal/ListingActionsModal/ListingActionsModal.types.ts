import type { ReactNode } from 'react';

export type ListingActionItem = {
  id: string;
  label: string;
  iconName?: string;
  icon?: ReactNode;
  iconColor?: string;
  /** Деструктивное действие (красный текст) без хардкода hex в screen. */
  destructive?: boolean;
  /** @deprecated Предпочтительно `destructive`. */
  textColor?: string;
};

export type ListingActionsModalScreenProps = {
  visible: boolean;
  closeLabel?: string;
  showCloseButton?: boolean;
  onClose: () => void;
  items: ListingActionItem[];
  isLoading?: boolean;
  errorText?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  retryLabel?: string;
  onRetry?: () => void;
  onSelect: (id: string) => void;
};

export type ListingActionsModalProps = {
  visible: boolean;
  closeLabel?: string;
  showCloseButton?: boolean;
  onClose: () => void;
  items: ListingActionItem[];
  isLoading?: boolean;
  errorText?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  retryLabel?: string;
  onRetry?: () => void;
  onSelect: (id: string) => void;
};
