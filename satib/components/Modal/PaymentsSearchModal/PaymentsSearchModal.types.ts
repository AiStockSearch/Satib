import type { PaymentsSearchCriteria } from '@/screens/Payments/Payments.types';

export type PaymentsSearchModalProps = {
  visible: boolean;
  initialCriteria: PaymentsSearchCriteria;
  onClose: () => void;
  onApply: (criteria: PaymentsSearchCriteria) => void;
};

