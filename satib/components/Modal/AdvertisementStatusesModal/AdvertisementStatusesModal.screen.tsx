import { View } from 'react-native';

import { ModalAppHeader, ModalOptionRow, ModalState } from '@/components/Molecules/Modal';
import { ModalWrapper } from '@/wrapper/Modal';

import { colors as colorsConstants } from '@/constants/Colors';
import { advertisementStatusesModalStyles as styles } from './AdvertisementStatusesModal.styles';
import type { AdvertisementStatusesModalScreenProps } from './AdvertisementStatusesModal.types';

export function AdvertisementStatusesModalScreen({
  visible,
  selectedId,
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
}: AdvertisementStatusesModalScreenProps) {
  const stateKind = isLoading ? 'loading' : errorText ? 'error' : items.length === 0 ? 'empty' : null;

  return (
    <ModalWrapper visible={visible} bottomSheet onClose={onClose} backgroundColor="transparent">
      <View style={styles.card}>
        <ModalAppHeader
          title='Статусы объявлений'
          closeLabel={closeLabel}
          showCloseButton={showCloseButton}
          onClose={onClose}
          testIDPrefix='advertisement-statuses-modal'
        />
        {stateKind ? (
          <ModalState
            kind={stateKind}
            title={stateKind === 'empty' ? emptyTitle : undefined}
            description={stateKind === 'error' ? errorText : emptyDescription}
            retryLabel={retryLabel}
            onRetry={stateKind === 'error' ? onRetry : undefined}
            testIDPrefix='advertisement-statuses-modal-state'
          />
        ) : (
          <View style={styles.list}>
            {items.map((item) => (
              <View
                key={item.id}
                style={styles.row}
              >
                <View style={item.id === selectedId ? { backgroundColor: colorsConstants.footerLink.background, borderRadius: 10 } : null}>
                  <ModalOptionRow
                    item={{
                      id: item.id,
                      label: item.label,
                      ...(item.showCount === false ? {} : { trailingText: String(item.count) }),
                      leading: { type: 'none' },
                      suppressZeroCountDisabled: true,
                    }}
                    onPress={onSelect}
                    testID={`advertisement-statuses-modal-option-${item.id}`}
                  />
                </View>
              </View>
            ))}
          </View>
        )}
      </View>
    </ModalWrapper>
  );
}
