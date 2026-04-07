import type { CategoryAttrDto } from '@/api/categories/categoriesApi';
import type { ListingWizardCharacteristicValue } from '@/features/listing-wizard';
import type { SearchItem, SearchSubmitPayload } from '@/components/Modal/SearchableListModal/SearchableListModal.types';

export type CharacteriscticWizardCopy = {
  emptyTitle: string;
  emptyDescription: string;
  errorTitle: string;
  retryLabel: string;
  yesLabel: string;
  noLabel: string;
  pickValueTitle: string;
  pickValueSearchPlaceholder: string;
  applyLabel: string;
  closeLabel: string;
  inputSubmitLabel: string;
  inputCancelLabel: string;
};

export type CharacteriscticWizardProps = {
  schema: CategoryAttrDto[] | null;
  loading: boolean;
  errorText?: string | null;

  characteristics: Record<string, ListingWizardCharacteristicValue>;
  onChangeCharacteristic: (key: string, value: ListingWizardCharacteristicValue) => void;

  onRetry?: () => void;
  copy: CharacteriscticWizardCopy;
};

export type CharacteriscticWizardRowVm = {
  code: string;
  label: string;
  valueText: string;
  disabled?: boolean;
};

export type CharacteriscticWizardViewStyles = {
  root: object;
  list: object;
  listContent: object;
  rowWrap: object;
  stateWrap: object;
  stateTitle: object;
  stateDescription: object;
  retryButtonWrap: object;
};

export type CharacteriscticWizardViewProps = {
  loading: boolean;
  errorText?: string | null;
  copy: CharacteriscticWizardCopy;
  styles: CharacteriscticWizardViewStyles;

  rows: CharacteriscticWizardRowVm[];
  onPressRow: (code: string) => void;

  isSearchableListVisible: boolean;
  isTextModalVisible: boolean;
  modalItems: SearchItem[];
  selectedIds: string[];
  modalMode: 'single' | 'multi';
  onCloseActive: () => void;
  onSubmitSelection: (payload: SearchSubmitPayload) => void;
  onRetry?: () => void;

  inputLabel: string;
  inputPlaceholder: string;
  inputValue: string;
  onChangeInputValue: (text: string) => void;
  onApplyInputValue: () => void;
  inputKeyboardType: 'default' | 'numeric';
};

