import type { ReactNode } from 'react';

export type SearchItem = {
  id: string;
  label: string;
  subtitle?: string;
  disabled?: boolean;
  icon?: ReactNode;
  keywords?: string[];
};

export type SelectionMode = 'single' | 'multi';

export type SearchSubmitPayload = {
  selectedIds: string[];
  query: string;
};

export type SearchableListModalScreenProps = {
  visible: boolean;
  title: string;
  closeLabel?: string;
  showCloseButton?: boolean;
  searchPlaceholder: string;
  submitLabel: string;
  searchEnabled: boolean;
  mode: SelectionMode;
  query: string;
  items: SearchItem[];
  selectedIds: string[];
  loading: boolean;
  errorText?: string | null;
  /** Overrides default empty copy when list has zero items. */
  emptyTitle?: string;
  emptyDescription?: string;
  /** Label for error retry (defaults inside ModalState). */
  retryLabel?: string;
  hasMore: boolean;
  onClose: () => void;
  onSearchChange: (query: string) => void;
  onToggleItem: (id: string) => void;
  onSubmit: () => void;
  onLoadMore?: () => void;
  onRetry?: () => void;
  optionTestIDPrefix: string;
  closeButtonTestID: string;
  submitButtonTestID: string;
  searchInputTestID: string;
  /** Заголовок секции выбранных (multi); строка из Connected + Lingui. */
  multiSelectedSectionTitle: string;
  /** Заголовок секции остальных (multi). */
  multiUnselectedSectionTitle: string;
};

export type SearchableListModalProps = {
  visible: boolean;
  onClose: () => void;

  title?: string;
  closeLabel?: string;
  showCloseButton?: boolean;
  searchPlaceholder?: string;
  submitLabel?: string;
  searchEnabled?: boolean;

  mode?: SelectionMode;
  items: SearchItem[];
  selectedIds?: string[];

  searchValue?: string;
  defaultSearchValue?: string;
  onSearchChange?: (query: string) => void;

  loading?: boolean;
  errorText?: string | null;
  emptyTitle?: string;
  emptyDescription?: string;
  retryLabel?: string;
  hasMore?: boolean;
  onLoadMore?: () => void;
  onRetry?: () => void;

  onChangeSelection?: (nextSelectedIds: string[]) => void;
  onSubmitSelection?: (payload: SearchSubmitPayload) => void;
  /** When `mode` is `single`, tapping the already-selected item clears selection and submits `[]`. */
  singleSelectionAllowDeselect?: boolean;

  optionTestIDPrefix?: string;
  closeButtonTestID?: string;
  submitButtonTestID?: string;
  searchInputTestID?: string;
};
