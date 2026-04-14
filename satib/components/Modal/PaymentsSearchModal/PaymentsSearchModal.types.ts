import type { PaymentsSearchCriteria } from '@/screens/Payments/Payments.types';

export type PaymentsSearchModalProps = {
  visible: boolean;
  initialCriteria: PaymentsSearchCriteria;
  onClose: () => void;
  onApply: (criteria: PaymentsSearchCriteria) => void;
};

export type PaymentsSearchModalCopy = {
  title: string;
  close: string;
  amountFromLabel: string;
  amountFromPlaceholder: string;
  amountToLabel: string;
  amountToPlaceholder: string;
  dateFromLabel: string;
  datePlaceholder: string;
  dateToLabel: string;
  paymentNumberLabel: string;
  paymentNumberPlaceholder: string;
  productQueryLabel: string;
  productQueryPlaceholder: string;
  apply: string;
  reset: string;
};

export type PaymentsSearchModalScreenProps = {
  visible: boolean;
  draft: PaymentsSearchCriteria;
  copy: PaymentsSearchModalCopy;
  onClose: () => void;
  onApply: () => void;
  onReset: () => void;
  onChangeAmountFrom: (value: string) => void;
  onChangeAmountTo: (value: string) => void;
  onChangeDateFrom: (value: string) => void;
  onChangeDateTo: (value: string) => void;
  onChangePaymentNumber: (value: string) => void;
  onChangeProductQuery: (value: string) => void;
};

