import React from 'react';
import { Pressable, View } from 'react-native';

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
  primaryButtonColor,
  secondaryButtonColor,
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

        <Pressable
          accessibilityRole='button'
          onPress={onPrimaryPress}
          testID={`${testIDPrefix}-primary`}
          style={[styles.button, { backgroundColor: primaryButtonColor }]}
        >
          <Typography variant='button' weight='medium' family='inter' style={styles.primaryButtonText}>
            {primaryLabel}
          </Typography>
        </Pressable>

        <Pressable
          accessibilityRole='button'
          onPress={onSecondaryPress}
          testID={`${testIDPrefix}-secondary`}
          style={[styles.button, { backgroundColor: secondaryButtonColor }]}
        >
          <Typography variant='button' weight='medium' family='inter' style={styles.secondaryButtonText}>
            {secondaryLabel}
          </Typography>
        </Pressable>
      </View>
    </ModalWrapper>
  );
}
