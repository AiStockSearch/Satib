import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import React, { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { Keyboard } from 'react-native';

import { EMPTY_PAYMENTS_SEARCH_CRITERIA, type PaymentsSearchCriteria } from '@/screens/Payments/Payments.types';

import { PaymentsSearchModalScreen } from './PaymentsSearchModal.screen';
import type { PaymentsSearchModalProps } from './PaymentsSearchModal.types';

export const PaymentsSearchModalConnected = memo(function PaymentsSearchModalConnected({
  visible,
  initialCriteria,
  onClose,
  onApply,
}: PaymentsSearchModalProps) {
  const { i18n } = useLingui();
  const [draft, setDraft] = useState<PaymentsSearchCriteria>(initialCriteria);

  useEffect(() => {
    if (visible) {
      setDraft(initialCriteria);
      return;
    }
    Keyboard.dismiss();
  }, [initialCriteria, visible]);

  const handleApply = useCallback(() => {
    Keyboard.dismiss();
    onApply({
      amountFrom: draft.amountFrom.trim(),
      amountTo: draft.amountTo.trim(),
      dateFrom: draft.dateFrom.trim(),
      dateTo: draft.dateTo.trim(),
      paymentNumber: draft.paymentNumber.trim(),
      productQuery: draft.productQuery.trim(),
    });
    onClose();
  }, [draft, onApply, onClose]);

  const handleClose = useCallback(() => {
    Keyboard.dismiss();
    onClose();
  }, [onClose]);

  const handleReset = useCallback(() => {
    setDraft(EMPTY_PAYMENTS_SEARCH_CRITERIA);
    onApply(EMPTY_PAYMENTS_SEARCH_CRITERIA);
    handleClose();
  }, [handleClose, onApply]);

  const copy = useMemo(
    () => ({
      title: i18n._(t`Поиск по платежам`),
      close: i18n._(t`Закрыть`),
      amountFromLabel: i18n._(t`Сумма от`),
      amountFromPlaceholder: i18n._(t`Например: 10000`),
      amountToLabel: i18n._(t`Сумма до`),
      amountToPlaceholder: i18n._(t`Например: 500000`),
      dateFromLabel: i18n._(t`Дата от`),
      datePlaceholder: i18n._(t`ДД.ММ.ГГГГ`),
      dateToLabel: i18n._(t`Дата до`),
      paymentNumberLabel: i18n._(t`№ платежки`),
      paymentNumberPlaceholder: i18n._(t`Введите номер`),
      productQueryLabel: i18n._(t`Товар или описание`),
      productQueryPlaceholder: i18n._(t`Введите текст`),
      apply: i18n._(t`Применить`),
      reset: i18n._(t`Сбросить`),
    }),
    [i18n]
  );

  return (
    <PaymentsSearchModalScreen
      visible={visible}
      draft={draft}
      copy={copy}
      onClose={handleClose}
      onApply={handleApply}
      onReset={handleReset}
      onChangeAmountFrom={(value) => setDraft((prev) => ({ ...prev, amountFrom: value }))}
      onChangeAmountTo={(value) => setDraft((prev) => ({ ...prev, amountTo: value }))}
      onChangeDateFrom={(value) => setDraft((prev) => ({ ...prev, dateFrom: value }))}
      onChangeDateTo={(value) => setDraft((prev) => ({ ...prev, dateTo: value }))}
      onChangePaymentNumber={(value) => setDraft((prev) => ({ ...prev, paymentNumber: value }))}
      onChangeProductQuery={(value) => setDraft((prev) => ({ ...prev, productQuery: value }))}
    />
  );
});
