import React from 'react';
import { Pressable, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { ModalWrapper } from '@/wrapper/Modal/wrapper.modal';

import { chatCategoriesModalStyles as styles } from './ChatCategoriesModal.styles';
import type { ChatCategoriesModalScreenProps } from './ChatCategoriesModal.types';

export function ChatCategoriesModalScreen({
  visible,
  items,
  onClose,
  onSelect,
}: ChatCategoriesModalScreenProps) {
  return (
    <ModalWrapper visible={visible} bottomSheet onClose={onClose} backgroundColor='transparent'>
      <View style={styles.card}>
        <View style={styles.list}>
          {items.map((item) => (
            <Pressable
              key={item.id}
              testID={`chat-categories-option-${item.id}`}
              style={styles.row}
              onPress={() => onSelect(item.id)}
            >
              <Typography weight='regular' style={styles.label}>
                {item.label}
              </Typography>
              <Typography weight='light' style={styles.chevron}>›</Typography>
            </Pressable>
          ))}
        </View>
      </View>
    </ModalWrapper>
  );
}
