import { useTheme } from '@shopify/restyle';
import React, { memo, useMemo } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { CtaButton } from '@/components/Molecules/CtaButton';
import { AppTextField } from '@/components/Molecules/AppTextField';
import { ModalAppHeader } from '@/components/Molecules/Modal';
import type { AppRestyleTheme } from '@/theme';
import { vs } from '@/utils/scale';
import { ModalWrapper } from '@/wrapper/Modal';

import type { PaymentsSearchModalScreenProps } from './PaymentsSearchModal.types';

function createStyles() {
  return StyleSheet.create({
    actions: {
      gap: vs(10),
      flexDirection: 'row',
      marginTop: vs(18),
    },
    scrollContent: {
      flexGrow: 1,
    },
  });
}

export const PaymentsSearchModalScreen = memo(function PaymentsSearchModalScreen({
  visible,
  draft,
  copy,
  onClose,
  onApply,
  onReset,
  onChangeAmountFrom,
  onChangeAmountTo,
  onChangeDateFrom,
  onChangeDateTo,
  onChangePaymentNumber,
  onChangeProductQuery,
}: PaymentsSearchModalScreenProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createStyles(), []);

  return (
    <ModalWrapper visible={visible} bottomSheet onClose={onClose} backgroundColor={theme.colors.modalSheetCanvasBg}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <ModalAppHeader title={copy.title} closeLabel={copy.close} onClose={onClose} />

        <AppTextField
          label={copy.amountFromLabel}
          value={draft.amountFrom}
          inputProps={{ keyboardType: 'numeric' }}
          placeholder={copy.amountFromPlaceholder}
          onChangeText={onChangeAmountFrom}
          testID='payments-search-modal-amount-from'
        />
        <AppTextField
          label={copy.amountToLabel}
          value={draft.amountTo}
          inputProps={{ keyboardType: 'numeric' }}
          placeholder={copy.amountToPlaceholder}
          onChangeText={onChangeAmountTo}
          testID='payments-search-modal-amount-to'
        />
        <AppTextField
          label={copy.dateFromLabel}
          value={draft.dateFrom}
          placeholder={copy.datePlaceholder}
          onChangeText={onChangeDateFrom}
          testID='payments-search-modal-date-from'
        />
        <AppTextField
          label={copy.dateToLabel}
          value={draft.dateTo}
          placeholder={copy.datePlaceholder}
          onChangeText={onChangeDateTo}
          testID='payments-search-modal-date-to'
        />
        <AppTextField
          label={copy.paymentNumberLabel}
          value={draft.paymentNumber}
          placeholder={copy.paymentNumberPlaceholder}
          onChangeText={onChangePaymentNumber}
          testID='payments-search-modal-payment-number'
        />
        <AppTextField
          label={copy.productQueryLabel}
          value={draft.productQuery}
          placeholder={copy.productQueryPlaceholder}
          onChangeText={onChangeProductQuery}
          testID='payments-search-modal-product-query'
        />
        <View style={styles.actions}>
          <CtaButton
            variant='successSolid'
            label={copy.apply}
            onPress={onApply}
            flex
            size='s'
            testID='payments-search-modal-apply'
          />
          <CtaButton
            label={copy.reset}
            onPress={onReset}
            flex
            size='s'
            variant='dangerSubtle'
            testID='payments-search-modal-reset'
          />
        </View>
      </ScrollView>
    </ModalWrapper>
  );
});
