import React from 'react';
import { Pressable, View } from 'react-native';
import { Typography } from '@/components/Typography';
import { ModalWrapper } from '@/wrapper/Modal';
import { sortingModalStyles as styles } from './SortingModal.styles';
import type { SortingModalScreenProps } from './SortingModal.types';

export function SortingModalScreen({
  visible,
  title,
  closeLabel,
  options,
  onClose,
  onSelect,
}: SortingModalScreenProps) {
  return (
    <ModalWrapper visible={visible} onClose={onClose} bottomSheet backgroundColor='transparent'>
      <View style={styles.card}>
        <Pressable testID="sorting-modal-close-button" hitSlop={12} style={styles.closeButton} onPress={onClose}>
          <Typography style={styles.closeText}>{closeLabel}</Typography>
        </Pressable>

        <Typography style={styles.title}>{title}</Typography>

        <View style={styles.optionsList}>
          {options.map((option) => (
            <Pressable
              key={option.id}
              testID={`sorting-modal-option-${option.id}`}
              style={styles.optionRow}
              onPress={() => onSelect(option.id)}
            >
              <Typography weight='medium' style={styles.optionLabel}>{option.label}</Typography>
              <Typography weight='medium' style={styles.optionChevron}>›</Typography>
            </Pressable>
          ))}
        </View>
      </View>
    </ModalWrapper>
  );
}
