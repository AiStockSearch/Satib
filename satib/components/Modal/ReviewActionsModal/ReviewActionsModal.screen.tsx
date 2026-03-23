import React from 'react';
import { Pressable, View } from 'react-native';
import { SymbolView } from 'expo-symbols';

import { Typography } from '@/components/Typography';
import { ModalWrapper } from '@/wrapper/Modal/wrapper.modal';

import { reviewActionsModalStyles as styles } from './ReviewActionsModal.styles';
import type { ReviewActionsModalScreenProps } from './ReviewActionsModal.types';

export function ReviewActionsModalScreen({
  visible,
  closeLabel,
  actions,
  onClose,
  onSelectAction,
}: ReviewActionsModalScreenProps) {
  return (
    <ModalWrapper visible={visible} bottomSheet onClose={onClose} backgroundColor='transparent'>
      <View style={styles.card}>
        <Pressable onPress={onClose} testID='review-actions-close' style={styles.closeButton}>
          <Typography variant='body' weight='semibold' style={styles.closeText}>
            {closeLabel}
          </Typography>
        </Pressable>

        <View style={styles.list}>
          {actions.map((action) => (
            <Pressable
              key={action.id}
              testID={`review-actions-option-${action.id}`}
              style={styles.row}
              onPress={() => onSelectAction(action.id)}
            >
              <SymbolView name={action.iconName} size={20} tintColor='#23252C' />
              <Typography variant='h4' weight='regular' style={styles.label}>
                {action.label}
              </Typography>
            </Pressable>
          ))}
        </View>
      </View>
    </ModalWrapper>
  );
}
