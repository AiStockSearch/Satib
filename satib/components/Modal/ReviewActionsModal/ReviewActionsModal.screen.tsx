import React from 'react';
import { View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { ModalAppHeader, ModalOptionRow, ModalState } from '@/components/Molecules/Modal';
import type { AppRestyleTheme } from '@/theme';
import { ModalWrapper } from '@/wrapper/Modal/wrapper.modal';
import { getModalIcon } from '../assets';

import { reviewActionsModalStyles as styles } from './ReviewActionsModal.styles';
import type { ReviewActionsModalScreenProps } from './ReviewActionsModal.types';

export function ReviewActionsModalScreen({
  visible,
  closeLabel,
  showCloseButton = true,
  closeButtonVariant = 'label',
  actions,
  isLoading = false,
  errorText,
  emptyTitle,
  emptyDescription,
  retryLabel,
  onRetry,
  onClose,
  onSelect,
}: ReviewActionsModalScreenProps) {
  const theme = useTheme<AppRestyleTheme>();
  const defaultIconColor = theme.colors.modalIconDefault;
  const stateKind = isLoading ? 'loading' : errorText ? 'error' : actions.length === 0 ? 'empty' : null;

  return (
    <ModalWrapper visible={visible} bottomSheet onClose={onClose} backgroundColor='transparent'>
      <View style={styles.card}>
        <ModalAppHeader
          title='Действия'
          closeLabel={closeLabel}
          showCloseButton={showCloseButton}
          closeButtonVariant={closeButtonVariant}
          onClose={onClose}
          testIDPrefix='review-actions'
        />

        {stateKind ? (
          <ModalState
            kind={stateKind}
            title={stateKind === 'empty' ? emptyTitle : undefined}
            description={stateKind === 'error' ? errorText : emptyDescription}
            retryLabel={retryLabel}
            onRetry={stateKind === 'error' ? onRetry : undefined}
            testIDPrefix='review-actions-state'
          />
        ) : (
          <View style={styles.list}>
            {actions.map((action) => (
              <View
                key={action.id}
                style={styles.row}
              >
                <ModalOptionRow
                  item={{
                    id: action.id,
                    label: action.label,
                    leading: action.iconName
                      ? {
                        type: 'icon',
                        icon: React.createElement(getModalIcon(action.iconName), {
                          size: 20,
                          color: defaultIconColor,
                        }),
                      }
                      : { type: 'none' },
                  }}
                  onPress={onSelect}
                  testID={`review-actions-option-${action.id}`}
                  chevron={false}
                />
              </View>
            ))}
          </View>
        )}
      </View>
    </ModalWrapper>
  );
}
