import React from 'react';
import { View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { ModalAppHeader, ModalOptionRow, ModalState } from '@/components/Molecules/Modal';
import type { AppRestyleTheme } from '@/theme';
import { ModalWrapper } from '@/wrapper/Modal';

import { createSortingModalStyles } from './SortingModal.styles';
import type { SortingModalScreenProps } from './SortingModal.types';

export function SortingModalScreen({
  visible,
  title,
  closeLabel,
  showCloseButton = true,
  options,
  isLoading = false,
  errorText,
  emptyTitle,
  emptyDescription,
  retryLabel,
  onRetry,
  onClose,
  onSelect,
}: SortingModalScreenProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = React.useMemo(() => createSortingModalStyles(theme.colors), [theme.colors]);

  const stateKind = isLoading ? 'loading' : errorText ? 'error' : options.length === 0 ? 'empty' : null;

  return (
    <ModalWrapper visible={visible} onClose={onClose} bottomSheet>
      <View style={styles.card}>
        <ModalAppHeader
          title={title}
          closeLabel={closeLabel}
          showCloseButton={showCloseButton}
          onClose={onClose}
          testIDPrefix='sorting-modal'
        />

        {stateKind ? (
          <ModalState
            kind={stateKind}
            title={stateKind === 'empty' ? emptyTitle : undefined}
            description={stateKind === 'error' ? errorText : emptyDescription}
            retryLabel={retryLabel}
            onRetry={stateKind === 'error' ? onRetry : undefined}
            testIDPrefix='sorting-modal-state'
          />
        ) : (
          <View style={styles.optionsList}>
            {options.map((option) => (
              <View
                key={option.id}
                style={styles.optionRow}
              >
                <ModalOptionRow
                  item={{
                    id: option.id,
                    label: option.label,
                    subtitle: option.subtitle,
                    disabled: option.disabled,
                    leading: option.icon ? { type: 'icon', icon: option.icon } : { type: 'none' },
                  }}
                  onPress={onSelect}
                  testID={`sorting-modal-option-${option.id}`}
                />
              </View>
            ))}
          </View>
        )}
      </View>
    </ModalWrapper>
  );
}
