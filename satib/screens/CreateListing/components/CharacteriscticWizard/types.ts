import type { TextStyle, ViewStyle } from 'react-native';

import type { CategoryAttrDto } from '@/api/categories/categoriesApi';
import type { ListingWizardCharacteristicValue } from '@/features/listing-wizard';
import type { SearchItem, SearchSubmitPayload } from '@/components/Modal/SearchableListModal/SearchableListModal.types';

export type CharacteristicWizardCopy = {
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
  inputValueTitle: string;
  inputSubmitLabel: string;
  inputCancelLabel: string;
  requiredFieldErrorText: string;
  invalidNumberErrorText: string;
};

export type CharacteristicWizardProps = {
  schema: CategoryAttrDto[] | null;
  loading: boolean;
  errorText?: string | null;

  characteristics: Record<string, ListingWizardCharacteristicValue>;
  onChangeCharacteristic: (key: string, value: ListingWizardCharacteristicValue) => void;

  onRetry?: () => void;
  copy: CharacteristicWizardCopy;
};

export type CharacteristicWizardRowVm = {
  code: string;
  label: string;
  valueText: string;
  disabled?: boolean;
  status?: 'default' | 'error';
  errorText?: string;
};

export type CharacteristicWizardViewStyles = {
  root: ViewStyle;
  list: ViewStyle;
  listContent: ViewStyle;
  listFooterSpacer: ViewStyle;
  rowWrap: ViewStyle;
  stateWrap: ViewStyle;
  stateTitle: TextStyle;
  stateDescription: TextStyle;
  retryButtonWrap: ViewStyle;
};

export type CharacteristicWizardViewProps = {
  loading: boolean;
  errorText?: string | null;
  copy: CharacteristicWizardCopy;
  styles: CharacteristicWizardViewStyles;

  rows: CharacteristicWizardRowVm[];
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
  inputTitle: string;
  inputValue: string;
  onChangeInputValue: (text: string) => void;
  onApplyInputValue: () => void;
  inputKeyboardType: 'default' | 'numeric';
  inputStatus?: 'default' | 'error';
  inputErrorText?: string;
};

// Backward-compatible aliases for existing imports.
export type CharacteriscticWizardCopy = CharacteristicWizardCopy;
export type CharacteriscticWizardProps = CharacteristicWizardProps;
export type CharacteriscticWizardRowVm = CharacteristicWizardRowVm;
export type CharacteriscticWizardViewStyles = CharacteristicWizardViewStyles;
export type CharacteriscticWizardViewProps = CharacteristicWizardViewProps;

