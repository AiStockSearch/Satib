import React from 'react';
import { View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { ModalAppHeader, ModalOptionRow, ModalState } from '@/components/Molecules/Modal';
import type { AppRestyleTheme } from '@/theme';
import { ModalWrapper } from '@/wrapper/Modal/wrapper.modal';
import { getModalIcon } from '../assets';

import { listingActionsModalStyles as styles } from './ListingActionsModal.styles';
import type { ListingActionsModalScreenProps } from './ListingActionsModal.types';

export function ListingActionsModalScreen({
  visible,
  closeLabel,
  showCloseButton = true,
  onClose,
  items,
  isLoading = false,
  errorText,
  emptyTitle,
  emptyDescription,
  retryLabel,
  onRetry,
  onSelect,
}: ListingActionsModalScreenProps) {
  const theme = useTheme<AppRestyleTheme>();
  const defaultIconColor = theme.colors.modalIconDefault;
  const stateKind = isLoading ? 'loading' : errorText ? 'error' : items.length === 0 ? 'empty' : null;

  return (
    <ModalWrapper visible={visible} bottomSheet onClose={onClose} backgroundColor="transparent">
      <View style={styles.card}>
        <ModalAppHeader
          title='Действия'
          closeLabel={closeLabel}
          showCloseButton={showCloseButton}
          onClose={onClose}
          testIDPrefix='listing-actions-modal'
        />
        {stateKind ? (
          <ModalState
            kind={stateKind}
            title={stateKind === 'empty' ? emptyTitle : undefined}
            description={stateKind === 'error' ? errorText : emptyDescription}
            retryLabel={retryLabel}
            onRetry={stateKind === 'error' ? onRetry : undefined}
            testIDPrefix='listing-actions-modal-state'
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
                    destructive: item.destructive === true,
                    leading: item.icon
                      ? { type: 'icon', icon: item.icon }
                      : {
                        type: 'icon',
                        icon: React.createElement(getModalIcon(item.iconName), {
                          size: 20,
                          color:
                            item.iconColor ??
                            (item.destructive ? theme.colors.modalDestructiveText : defaultIconColor),
                        }),
                      },
                  }}
                  onPress={onSelect}
                  testID={`listing-actions-modal-option-${item.id}`}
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
