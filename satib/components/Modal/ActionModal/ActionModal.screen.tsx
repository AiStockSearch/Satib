import React from 'react';
import { View } from 'react-native';

import { ModalButton } from '@/components/Molecules/Modal';
import { Typography } from '@/components/Typography';
import { ModalWrapper } from '@/wrapper/Modal/wrapper.modal';

import { actionModalStyles as styles } from './ActionModal.styles';
import type { ActionModalScreenProps } from './ActionModal.types';

export function ActionModalScreen({
  visible,
  title,
  description,
  primaryLabel,
  secondaryLabel,
  onPrimaryPress,
  onSecondaryPress,
  testIDPrefix,
}: ActionModalScreenProps) {
  return (
    <ModalWrapper visible={visible} bottomSheet onClose={onSecondaryPress} backgroundColor='transparent'>
      <View style={styles.card}>
        <Typography weight='bold' style={styles.title}>
          {title}
        </Typography>
        <Typography variant='body' weight='light' style={styles.description}>
          {description}
        </Typography>

        <ModalButton
          label={primaryLabel}
          onPress={onPrimaryPress}
          testID={`${testIDPrefix}-primary`}
          size='sm'
          variant='destructive'
        />

        <ModalButton
          label={secondaryLabel}
          onPress={onSecondaryPress}
          testID={`${testIDPrefix}-secondary`}
          size='sm'
          variant='secondary'
        />
      </View>
    </ModalWrapper>
  );
}
