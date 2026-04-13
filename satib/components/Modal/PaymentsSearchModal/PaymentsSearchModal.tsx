import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { useTheme } from '@shopify/restyle';
import React, { memo, useEffect, useMemo, useState } from 'react';
import { Keyboard, ScrollView, StyleSheet, View } from 'react-native';

import { CtaButton } from '@/components/Molecules/CtaButton';
import { AppTextField } from '@/components/Molecules/AppTextField';
import { ModalAppHeader } from '@/components/Molecules/Modal';
import type { AppRestyleTheme } from '@/theme';
import { vs } from '@/utils/scale';
import { ModalWrapper } from '@/wrapper/Modal/wrapper.modal';
import { EMPTY_PAYMENTS_SEARCH_CRITERIA, type PaymentsSearchCriteria } from '@/screens/Payments/Payments.types';

import type { PaymentsSearchModalProps } from './PaymentsSearchModal.types';

function createStyles() {
  return StyleSheet.create({
    actions: {
      gap: vs(10),
      flexDirection: 'row',
      marginTop: vs(18),
    },
    input: {
      marginTop: vs(10),
    },
    inputsGroup: {
      marginTop: vs(6),
      gap: vs(8),
    },
  });
}

export const PaymentsSearchModal = memo(function PaymentsSearchModal({
  visible,
  initialCriteria,
  onClose,
  onApply,
}: PaymentsSearchModalProps) {
  const { i18n } = useLingui();
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createStyles(), []);
  const [draft, setDraft] = useState<PaymentsSearchCriteria>(initialCriteria);

  useEffect(() => {
    if (visible) {
      setDraft(initialCriteria);
      return;
    }
    Keyboard.dismiss();
  }, [initialCriteria, visible]);

  const handleApply = () => {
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
  };

  const handleClose = () => {
    Keyboard.dismiss();
    onClose();
  };

  return (
    <ModalWrapper visible={visible} bottomSheet onClose={handleClose} backgroundColor={theme.colors.modalSheetCanvasBg}>

      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <ModalAppHeader title={i18n._(t`Поиск по платежам`)} closeLabel={i18n._(t`Закрыть`)} onClose={handleClose} />

        <AppTextField
          label={i18n._(t`Сумма от`)}
          value={draft.amountFrom}
          inputProps={{ keyboardType: 'numeric' }}
          placeholder={i18n._(t`Например: 10000`)}
          onChangeText={(value) => setDraft((prev) => ({ ...prev, amountFrom: value }))}
          testID='payments-search-modal-amount-from'
        />
        <AppTextField
          label={i18n._(t`Сумма до`)}
          value={draft.amountTo}
          inputProps={{ keyboardType: 'numeric' }}
          placeholder={i18n._(t`Например: 500000`)}
          onChangeText={(value) => setDraft((prev) => ({ ...prev, amountTo: value }))}
          testID='payments-search-modal-amount-to'
        />
        <AppTextField
          label={i18n._(t`Дата от`)}
          value={draft.dateFrom}
          placeholder={i18n._(t`ДД.ММ.ГГГГ`)}
          onChangeText={(value) => setDraft((prev) => ({ ...prev, dateFrom: value }))}
          testID='payments-search-modal-date-from'
        />
        <AppTextField
          label={i18n._(t`Дата до`)}
          value={draft.dateTo}
          placeholder={i18n._(t`ДД.ММ.ГГГГ`)}
          onChangeText={(value) => setDraft((prev) => ({ ...prev, dateTo: value }))}
          testID='payments-search-modal-date-to'
        />
        <AppTextField
          label={i18n._(t`№ платежки`)}
          value={draft.paymentNumber}
          placeholder={i18n._(t`Введите номер`)}
          onChangeText={(value) => setDraft((prev) => ({ ...prev, paymentNumber: value }))}
          testID='payments-search-modal-payment-number'
        />
        <AppTextField
          label={i18n._(t`Товар или описание`)}
          value={draft.productQuery}
          placeholder={i18n._(t`Введите текст`)}
          onChangeText={(value) => setDraft((prev) => ({ ...prev, productQuery: value }))}
          testID='payments-search-modal-product-query'
        />
        <View style={styles.actions}>
          <CtaButton
            variant="successSolid"
            label={i18n._(t`Применить`)}
            onPress={handleApply}
            flex
            size="s"
            testID="payments-search-modal-apply"
          />
          <CtaButton
            label={i18n._(t`Сбросить`)}
            onPress={() => {
              setDraft(EMPTY_PAYMENTS_SEARCH_CRITERIA);
              onApply(EMPTY_PAYMENTS_SEARCH_CRITERIA);
              handleClose();
            }}
            flex
            size="s"
            variant="dangerSubtle"
            testID="payments-search-modal-reset"
          />
        </View>
      </ScrollView>
    </ModalWrapper>
  );
});

