import React from 'react';
import { useLingui } from '@lingui/react';
import { t } from '@lingui/macro';
import { renderPaymentMethodIcon } from '@/assets/icons/payment';
import { ModalDraftWrapper } from '@/wrapper/Modal';
import { useWallet } from '@/core/react/contexts/WalletContext';

import type {
  PaymentMethodDraft,
  PaymentMethodItem,
  PaymentMethodModalHandle,
  PaymentMethodModalProps,
  PaymentMethodSubmitPayload,
} from './PaymentMethodModal.types';
import { PaymentMethodModalScreen } from './PaymentMethodModal.screen';
import { buildBonusLabel, buildPayLabel, buildWalletAmountLabel } from './PaymentMethodModal.utils';

function resolveInitialMethodId(methods: PaymentMethodItem[], initialMethodId?: string | null) {
  if (initialMethodId && methods.some((m) => m.id === initialMethodId && !m.disabled)) {
    return initialMethodId;
  }

  const firstEnabled = methods.find((m) => !m.disabled);
  return firstEnabled?.id ?? null;
}

function PaymentMethodModalConnectedInner(
  {
    visible,
    onClose,
    onPay,
    onSubmit,
    onMethodChange,
    onBonusChange,
    walletAmount: walletAmountProp,
    bonusAmount: bonusAmountProp,
    payAmount: payAmountProp,
    title,
    closeLabel,
    bonusLabel,
    payLabel,
    methods,
    initialMethodId = null,
    initialBonusEnabled = true,
    guard,
  }: PaymentMethodModalProps,
  ref: React.ForwardedRef<PaymentMethodModalHandle>,
) {
  const { i18n } = useLingui();
  const { walletBalance, bonusBalance, topUpAmount } = useWallet();
  const walletAmount = walletAmountProp ?? walletBalance;
  const bonusAmount = bonusAmountProp ?? bonusBalance;
  const payAmount = payAmountProp ?? topUpAmount;
  const isWalletInsufficient = walletAmount < payAmount;
  const defaultMethods = React.useMemo<PaymentMethodItem[]>(
    () => [
      {
        id: 'wallet',
        title: i18n._(t`Мой кошелёк`),
        description: isWalletInsufficient
          ? `${buildWalletAmountLabel(i18n, walletAmount)} • ${i18n._(t`Недостаточно средств`)}`
          : buildWalletAmountLabel(i18n, walletAmount),
        disabled: isWalletInsufficient,
        icon: renderPaymentMethodIcon('wallet'),
      },
      {
        id: 'paynet',
        title: 'PAYNET',
        icon: renderPaymentMethodIcon('paynet'),
        description: i18n._(t`Скоро будет доступно`),
        disabled: true,
      },
      {
        id: 'click',
        title: 'ClickUZ',
        icon: renderPaymentMethodIcon('click'),
        description: i18n._(t`Скоро будет доступно`),
        disabled: true,
      },
      {
        id: 'payme', title: 'Payme', icon: renderPaymentMethodIcon('payme'),
        description: i18n._(t`Скоро будет доступно`),
        disabled: true,
      },
    ],
    [i18n, isWalletInsufficient, payAmount, walletAmount],
  );
  const resolvedMethods = methods ?? defaultMethods;
  const resolvedTitle = title ?? i18n._(t`Выберите способ оплаты`);
  const resolvedCloseLabel = closeLabel ?? i18n._(t`Закрыть`);
  const resolvedBonusLabel = bonusLabel ?? buildBonusLabel(i18n, bonusAmount);
  const resolvedPayLabel = payLabel ?? buildPayLabel(i18n, payAmount);
  const initialDraft = React.useMemo<PaymentMethodDraft>(
    () => ({
      methodId: resolveInitialMethodId(resolvedMethods, initialMethodId),
      bonusEnabled: initialBonusEnabled,
    }),
    [initialBonusEnabled, initialMethodId, resolvedMethods],
  );

  const handleSubmit = React.useCallback(
    (draft: PaymentMethodDraft) => {
      const payload: PaymentMethodSubmitPayload = { ...draft, payAmount };
      onSubmit?.(payload);
      onPay?.(payload);
    },
    [onPay, onSubmit, payAmount],
  );

  return (
    <ModalDraftWrapper<PaymentMethodDraft>
      ref={ref}
      visible={visible}
      initialDraft={initialDraft}
      onClose={onClose}
      onSubmit={handleSubmit}
      guard={guard}
    >
      {({ draft, setDraft, close, submit }) => (
        <PaymentMethodModalScreen
          visible={visible}
          title={resolvedTitle}
          closeLabel={resolvedCloseLabel}
          methods={resolvedMethods}
          selectedMethodId={draft.methodId}
          bonusEnabled={draft.bonusEnabled}
          bonusLabel={resolvedBonusLabel}
          payLabel={resolvedPayLabel}
          onClose={close}
          onSelectMethod={(methodId) => {
            const method = resolvedMethods.find((m) => m.id === methodId);
            if (!method || method.disabled) return;
            setDraft((prev) => ({ ...prev, methodId }));
            onMethodChange?.(methodId);
          }}
          onToggleBonus={(next) => {
            setDraft((prev) => ({ ...prev, bonusEnabled: next }));
            onBonusChange?.(next);
          }}
          onPay={submit}
        />
      )}
    </ModalDraftWrapper>
  );
}

export const PaymentMethodModalConnected = React.forwardRef(PaymentMethodModalConnectedInner);
PaymentMethodModalConnected.displayName = 'PaymentMethodModalConnected';
