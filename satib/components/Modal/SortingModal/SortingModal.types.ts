import type { ReactNode } from 'react';

export type SortingOptionItem = {
  id: string;
  label: string;
  subtitle?: string;
  disabled?: boolean;
  /** Rendered as `ModalOptionRow` leading icon when set. */
  icon?: ReactNode;
  /** Used when parent does not supply `onSearchChange` and search is enabled upstream. */
  keywords?: string[];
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
  /** Highlights the row in single-select (passed through to SearchableListModal as `selectedIds`). */
  selectedId?: string;
  /** Option row testID = `${prefix}-${id}`; default matches legacy SortingModal. */
  optionTestIDPrefix?: string;
  /** Close control test id; default matches legacy SortingModal. */
  closeButtonTestID?: string;
  isLoading?: boolean;
  errorText?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  retryLabel?: string;
  onRetry?: () => void;
};
