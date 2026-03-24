import type { ReactNode } from 'react';
import type { ModalDraftHandle, ModalGuardResult } from '@/wrapper/Modal';

export type PaymentMethodItem = {
  id: string;
  title: string;
  description?: string;
  disabled?: boolean;
  icon?: ReactNode;
};

export type PaymentMethodModalScreenProps = {
  visible: boolean;
  title: string;
  closeLabel: string;
  methods: PaymentMethodItem[];
  selectedMethodId: string | null;
  bonusEnabled: boolean;
  bonusLabel: string;
  payLabel: string;
  walletAmountLabel?: string;
  onClose: () => void;
  onSelectMethod: (methodId: string) => void;
  onToggleBonus: (value: boolean) => void;
  onPay: () => void;
};

export type PaymentMethodModalProps = {
  visible: boolean;
  onClose: () => void;
  walletAmount?: number;
  bonusAmount?: number;
  payAmount?: number;
  onMethodChange?: (methodId: string) => void;
  onBonusChange?: (next: boolean) => void;
  onPay?: (payload: { methodId: string | null; bonusEnabled: boolean; payAmount: number }) => void;
  title?: string;
  closeLabel?: string;
  bonusLabel?: string;
  payLabel?: string;
  methods?: PaymentMethodItem[];
  initialMethodId?: string | null;
  initialBonusEnabled?: boolean;
  guard?: (draft: PaymentMethodDraft) => ModalGuardResult;
  onSubmit?: (payload: PaymentMethodSubmitPayload) => void;
};

export type PaymentMethodDraft = {
  methodId: string | null;
  bonusEnabled: boolean;
};

export type PaymentMethodSubmitPayload = PaymentMethodDraft & {
  payAmount: number;
};

export type PaymentMethodModalHandle = ModalDraftHandle<PaymentMethodDraft>;
