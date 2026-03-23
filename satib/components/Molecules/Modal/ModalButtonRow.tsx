import React from 'react';
import { StyleSheet, View } from 'react-native';

import { vs } from '@/utils/scale';

import { ModalButton } from './ModalButton';
import type { ModalButtonProps } from './types';

type ModalButtonRowProps = {
  primary?: ModalButtonProps;
  secondary?: ModalButtonProps;
};

export function ModalButtonRow({ primary, secondary }: ModalButtonRowProps) {
  if (!primary && !secondary) return null;

  return (
    <View style={styles.container}>
      {primary ? <ModalButton {...primary} /> : null}
      {secondary ? <ModalButton {...secondary} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: vs(10),
    gap: vs(8),
  },
});
