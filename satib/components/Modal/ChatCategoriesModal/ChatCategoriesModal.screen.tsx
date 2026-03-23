import React from 'react';
import { View } from 'react-native';

import { ModalAppHeader, ModalOptionRow, ModalState } from '@/components/Molecules/Modal';
import { ModalWrapper } from '@/wrapper/Modal/wrapper.modal';

import { chatCategoriesModalStyles as styles } from './ChatCategoriesModal.styles';
import type { ChatCategoriesModalScreenProps } from './ChatCategoriesModal.types';

export function ChatCategoriesModalScreen({
  visible,
  closeLabel,
  showCloseButton = true,
  items,
  isLoading = false,
  errorText,
  emptyTitle,
  emptyDescription,
  retryLabel,
  onRetry,
  onClose,
  onSelect,
}: ChatCategoriesModalScreenProps) {
  const stateKind = isLoading ? 'loading' : errorText ? 'error' : items.length === 0 ? 'empty' : null;

  return (
    <ModalWrapper visible={visible} bottomSheet onClose={onClose} backgroundColor='transparent'>
      <View style={styles.card}>
        <ModalAppHeader
          title='Категории'
          closeLabel={closeLabel}
          showCloseButton={showCloseButton}
          onClose={onClose}
          testIDPrefix='chat-categories'
        />
        {stateKind ? (
          <ModalState
            kind={stateKind}
            title={stateKind === 'empty' ? emptyTitle : undefined}
            description={stateKind === 'error' ? errorText : emptyDescription}
            retryLabel={retryLabel}
            onRetry={stateKind === 'error' ? onRetry : undefined}
            testIDPrefix='chat-categories-state'
          />
        ) : (
          <View style={styles.list}>
            {items.map((item) => (
              <View
                key={item.id}
                style={styles.row}
              >
                <ModalOptionRow
                  item={{
                    id: item.id,
                    label: item.label,
                    leading: { type: 'none' },
                  }}
                  onPress={onSelect}
                  testID={`chat-categories-option-${item.id}`}
                />
              </View>
            ))}
          </View>
        )}
      </View>
    </ModalWrapper>
  );
}
