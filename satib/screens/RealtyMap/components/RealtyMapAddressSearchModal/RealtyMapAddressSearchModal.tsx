import React, { memo, useMemo } from 'react';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import type { RealtyMapAddressOption } from '@/screens/RealtyMap/RealtyMap.types';

type Props = {
  visible: boolean;
  onClose: () => void;
  onSelectAddress: (address: RealtyMapAddressOption) => void;
  options?: RealtyMapAddressOption[];
};

const DEFAULT_ADDRESS_OPTIONS: RealtyMapAddressOption[] = [
  { id: '1', label: 'Tashkent City Mall', latitude: 41.3113, longitude: 69.2797 },
  { id: '2', label: 'Chorsu Bazaar', latitude: 41.3264, longitude: 69.2395 },
  { id: '3', label: 'Amir Temur Square', latitude: 41.3111, longitude: 69.2797 },
];

export const RealtyMapAddressSearchModal = memo(function RealtyMapAddressSearchModal({
  visible,
  onClose,
  onSelectAddress,
  options = DEFAULT_ADDRESS_OPTIONS,
}: Props) {
  const { i18n } = useLingui();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        backdrop: {
          flex: 1,
          backgroundColor: 'rgba(0, 0, 0, 0.4)',
          justifyContent: 'flex-end',
        },
        container: {
          borderTopLeftRadius: 16,
          borderTopRightRadius: 16,
          backgroundColor: '#FFFFFF',
          padding: 16,
          gap: 12,
        },
        item: {
          borderRadius: 10,
          paddingVertical: 12,
          paddingHorizontal: 10,
          backgroundColor: '#F1F3F5',
        },
        closeButton: {
          alignSelf: 'flex-end',
          paddingVertical: 6,
          paddingHorizontal: 8,
        },
        emptyState: {
          paddingVertical: 8,
        },
      }),
    [],
  );

  return (
    <Modal visible={visible} transparent animationType='slide' onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.container}>
          <Typography weight='semiBold'>{i18n._(t`Поиск по адресу`)}</Typography>
          {options.length ? (
            options.map((address, index) => (
              <Pressable
                key={address.id}
                testID={`realty-map-address-result-${index}`}
                style={styles.item}
                onPress={() => onSelectAddress(address)}
              >
                <Typography>{address.label}</Typography>
              </Pressable>
            ))
          ) : (
            <View testID='realty-map-address-empty-state' style={styles.emptyState}>
              <Typography>{i18n._(t`Ничего не найдено`)}</Typography>
            </View>
          )}
          <Pressable testID='realty-map-address-close' style={styles.closeButton} onPress={onClose}>
            <Typography>{i18n._(t`Закрыть`)}</Typography>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
});
