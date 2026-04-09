import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { useTheme } from '@shopify/restyle';
import React, { memo, useEffect, useMemo, useState } from 'react';
import { Keyboard, StyleSheet, View } from 'react-native';

import { CtaButton } from '@/components/Molecules/CtaButton';
import { AppTextField } from '@/components/Molecules/AppTextField';
import { ModalAppHeader } from '@/components/Molecules/Modal';
import type { AppRestyleTheme } from '@/theme';
import { vs } from '@/utils/scale';
import { ModalWrapper } from '@/wrapper/Modal/wrapper.modal';

import type { PaymentsSearchModalProps } from './PaymentsSearchModal.types';

function createStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    actions: {
      gap: vs(10),
      flexDirection: 'row',
      marginTop: vs(18),
    },
    input: {
      marginTop: vs(10),
    },
    label: {
      color: colors.modalTextFieldLabel,
    },
  });
}

export const PaymentsSearchModal = memo(function PaymentsSearchModal({ visible, value, onClose, onApply }: PaymentsSearchModalProps) {
  const { i18n } = useLingui();
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createStyles(theme.colors), [theme.colors]);
  const [draft, setDraft] = useState(value);

  useEffect(() => {
    if (visible) {
      setDraft(value);
      return;
    }
    Keyboard.dismiss();
  }, [visible, value]);

  const handleApply = () => {
    Keyboard.dismiss();
    onApply(draft.trim());
    onClose();
  };

  const handleClose = () => {
    Keyboard.dismiss();
    onClose();
  };

  return (
    <ModalWrapper visible={visible} bottomSheet onClose={handleClose} backgroundColor={theme.colors.modalSheetCanvasBg}>
      <ModalAppHeader title={i18n._(t`Поиск по платежам`)} closeLabel={i18n._(t`Закрыть`)} onClose={handleClose} />
      <View style={styles.input}>
        <AppTextField
          label={i18n._(t`Введите текст`)}
          value={draft}
          placeholder={i18n._(t`Название, № заказа или объявление`)}
          onChangeText={setDraft}
          testID='payments-search-modal-input'
        />
      </View>
      <View style={styles.actions}>
        <CtaButton
          variant='successSolid'
          label={i18n._(t`Применить`)}
          onPress={handleApply}
          flex
          size='s'
          testID='payments-search-modal-apply'
        />
        <CtaButton
          label={i18n._(t`Сбросить`)}
          onPress={() => {
            setDraft('');
            onApply('');
            handleClose();
          }}
          flex
          size='s'
          variant='dangerSubtle'
          testID='payments-search-modal-reset'
        />
      </View>
    </ModalWrapper>
  );
});

