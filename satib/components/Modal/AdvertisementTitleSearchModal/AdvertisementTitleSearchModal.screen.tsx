import { useTheme } from '@shopify/restyle';
import React, { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppTextField } from '@/components/Molecules/AppTextField';
import { CtaButton } from '@/components/Molecules/CtaButton';
import { ModalAppHeader } from '@/components/Molecules/Modal';
import type { AppRestyleTheme } from '@/theme';
import { vs } from '@/utils/scale';
import { ModalWrapper } from '@/wrapper/Modal';
import { colors as colorsConstants } from '@/constants/Colors';

import type { AdvertisementTitleSearchModalScreenProps } from './AdvertisementTitleSearchModal.types';

function createStyles() {
  return StyleSheet.create({
    actions: {
      gap: vs(10),
      flexDirection: 'row',
      marginTop: vs(18),
    },
  });
}

export const AdvertisementTitleSearchModalScreen = memo(function AdvertisementTitleSearchModalScreen({
  visible,
  draft,
  copy,
  testIDPrefix,
  onClose,
  onApply,
  onDraftChange,
}: AdvertisementTitleSearchModalScreenProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createStyles(), []);

  return (
    <ModalWrapper visible={visible} bottomSheet onClose={onClose} backgroundColor={theme.colors.modalSheetCanvasBg}>
      <ModalAppHeader title={copy.title} closeLabel={copy.close} onClose={onClose} />
      <AppTextField
        label={copy.label}
        value={draft}
        placeholder={copy.placeholder}
        onChangeText={onDraftChange}
        inputProps={{ keyboardType: 'default',
          style:{
            color: colorsConstants.footerLink.text,
          }
         }}
        testID={`${testIDPrefix}-input`}
      />
      <View style={styles.actions}>
        <CtaButton
          variant='successSolid'
          flex
          label={copy.apply}
          onPress={onApply}
          size='s'
          testID={`${testIDPrefix}-apply`}
        />
        <CtaButton
          label={copy.cancel}
          onPress={onClose}
          flex
          size='s'
          variant='dangerSubtle'
          testID={`${testIDPrefix}-cancel`}
        />
      </View>
    </ModalWrapper>
  );
});
