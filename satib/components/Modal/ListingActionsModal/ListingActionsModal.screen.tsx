import React from 'react';
import { Pressable, View } from 'react-native';
import { SymbolView } from 'expo-symbols';

import { Typography } from '@/components/Typography';
import { ModalWrapper } from '@/wrapper/Modal/wrapper.modal';

import { listingActionsModalStyles as styles } from './ListingActionsModal.styles';
import type { ListingActionsModalScreenProps } from './ListingActionsModal.types';

export function ListingActionsModalScreen({
  visible,
  onClose,
  items,
  onSelect,
}: ListingActionsModalScreenProps) {
  return (
    <ModalWrapper visible={visible} bottomSheet onClose={onClose} backgroundColor="transparent">
      <View style={styles.card}>
        <View style={styles.list}>
          {items.map((item) => (
            <Pressable
              key={item.id}
              testID={`listing-actions-modal-option-${item.id}`}
              style={styles.row}
              onPress={() => onSelect(item.id)}
            >
              <SymbolView name={item.iconName} size={20} tintColor={item.iconColor ?? '#23252C'} />
              <Typography
                variant="t"
                weight="medium"
                style={[styles.label, item.textColor ? { color: item.textColor } : null]}
              >
                {item.label}
              </Typography>
            </Pressable>
          ))}
        </View>
      </View>
    </ModalWrapper>
  );
}
