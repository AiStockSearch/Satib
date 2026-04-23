import React, { memo, useMemo } from 'react';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { useTheme } from '@shopify/restyle';
import { Modal, Pressable, StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import type { RealtyMapAddressOption } from '@/screens/RealtyMap/RealtyMap.types';
import type { AppRestyleTheme } from '@/theme';

type Props = {
  visible: boolean;
  onClose: () => void;
  onSelectAddress: (address: RealtyMapAddressOption) => void;
  options?: RealtyMapAddressOption[];
};

export const RealtyMapAddressSearchModal = memo(function RealtyMapAddressSearchModal({
  visible,
  onClose,
  onSelectAddress,
  options = [],
}: Props) {
  const { i18n } = useLingui();
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        backdrop: {
          flex: 1,
          backgroundColor: theme.colors.modalWrapperOverlayScrim,
          justifyContent: 'flex-end',
        },
        container: {
          borderTopLeftRadius: 16,
          borderTopRightRadius: 16,
          backgroundColor: theme.colors.modalSheetCanvasBg,
          padding: 16,
          gap: 12,
        },
        item: {
          borderRadius: 10,
          paddingVertical: 12,
          paddingHorizontal: 10,
          backgroundColor: theme.colors.mapPickerChromeSurfaceMuted,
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
    [theme],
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
