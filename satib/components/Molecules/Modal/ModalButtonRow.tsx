import React from 'react';
import { StyleSheet, View } from 'react-native';

import { vs } from '@/utils/scale';

import { CtaButton } from '../CtaButton';
import type { CtaButtonProps, CtaButtonSize, CtaButtonVariant } from '../CtaButton';
import type { ModalButtonProps } from './types';

type ModalButtonRowProps = {
  primary?: ModalButtonProps;
  secondary?: ModalButtonProps;
};

function mapModalButtonToCtaButtonProps(btn: ModalButtonProps): CtaButtonProps {
  const size: CtaButtonSize | undefined = btn.size === 'sm' ? 's' : btn.size === 'md' ? 'm' : undefined;
  const variant: CtaButtonVariant | undefined = btn.variant as CtaButtonVariant | undefined;

  return {
    label: btn.label,
    onPress: btn.onPress,
    testID: btn.testID,
    disabled: btn.disabled,
    size,
    variant,
  };
}

export function ModalButtonRow({ primary, secondary }: ModalButtonRowProps) {
  if (!primary && !secondary) return null;

  return (
    <View style={styles.container}>
      {primary ? <CtaButton {...mapModalButtonToCtaButtonProps(primary)} /> : null}
      {secondary ? <CtaButton {...mapModalButtonToCtaButtonProps(secondary)} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: vs(10),
    gap: vs(8),
  },
});
