import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { useTheme } from '@shopify/restyle';
import React, { memo, useEffect, useMemo, useState } from 'react';
import { Keyboard, StyleSheet, View } from 'react-native';

import { CtaButton } from '@/components/Molecules/CtaButton';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';
import { ModalWrapper } from '@/wrapper/Modal/wrapper.modal';

import { AppTextField } from '@/components/Molecules/AppTextField';
import type { AdvertisementTitleSearchModalProps } from './AdvertisementTitleSearchModal.types';
import { ModalAppHeader } from '@/components/Molecules/Modal';

function createStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    card: {
      paddingHorizontal: s(20),
      paddingBottom: vs(24),
      paddingTop: vs(8),
      flex:1
    },
    title: {
      marginBottom: vs(8),
      color: colors.modalTextFieldLabel,
    },
    actions: {
      gap: vs(10),
      flexDirection: 'row',
      marginTop: vs(18),
    },
  });
}

export const AdvertisementTitleSearchModal = memo(function AdvertisementTitleSearchModal({
  visible,
  value,
  onClose,
  onApply,
}: AdvertisementTitleSearchModalProps) {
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
        <ModalAppHeader
          title={i18n._(t`Поиск по названию`)}
          closeLabel={i18n._(t`Закрыть`)}
          onClose={handleClose}
        />
        <AppTextField
          label={i18n._(t`Введите часть названия`)}
          value={draft}
          placeholder={i18n._(t`Введите часть названия`)}
          onChangeText={setDraft}
          testID='advertisement-title-search-modal-input'
        />
        <View style={styles.actions}>
          <CtaButton
            variant='successSolid'
            label={i18n._(t`Применить`)}
            onPress={handleApply}
            size='s'
            testID='advertisement-title-search-modal-apply'
          />
          <CtaButton
            label={i18n._(t`Отмена`)}
            onPress={handleClose}
            size='s'
            variant='dangerSubtle'
            testID='advertisement-title-search-modal-cancel'
          />
        </View>
    </ModalWrapper>
  );
});
