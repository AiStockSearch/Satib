import React from 'react';
import { Pressable, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { ModalWrapper } from '@/wrapper/Modal/wrapper.modal';

import { advertisementStatusesModalStyles as styles } from './AdvertisementStatusesModal.styles';
import type { AdvertisementStatusesModalScreenProps } from './AdvertisementStatusesModal.types';

export function AdvertisementStatusesModalScreen({
  visible,
  onClose,
  items,
  onSelect,
}: AdvertisementStatusesModalScreenProps) {
  return (
    <ModalWrapper visible={visible} bottomSheet onClose={onClose} backgroundColor="transparent">
      <View style={styles.card}>
        <View style={styles.list}>
          {items.map((item) => (
            <Pressable
              key={item.id}
              testID={`advertisement-statuses-modal-option-${item.id}`}
              style={styles.row}
              onPress={() => onSelect(item.id)}
            >
              <View style={styles.left}>
                <Typography variant="t" weight="medium" style={styles.label}>
                  {item.label}
                </Typography>
                <Typography variant="t" weight="medium" style={styles.count}>
                  {item.count}
                </Typography>
              </View>
              <Typography variant="t" weight="medium" style={styles.chevron}>
                ›
              </Typography>
            </Pressable>
          ))}
        </View>
      </View>
    </ModalWrapper>
  );
}
