import React, { memo } from 'react';
import { Keyboard, Pressable, View } from 'react-native';
import { SymbolView } from 'expo-symbols';
import { useTheme } from '@shopify/restyle';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ModalWrapper } from '@/wrapper/Modal/wrapper.modal';
import { ModalAppHeader } from '@/components/Molecules/Modal';

import type { AdvertisementSortModalProps } from './AdvertisementSortModal.types';
import { createAdvertisementSortModalStyles } from './AdvertisementSortModal.styles';

type SymbolViewName = React.ComponentProps<typeof SymbolView>['name'];

function getOptionIconName(optionId: string): SymbolViewName {
  switch (optionId) {
    case 'new':
      return 'sparkles';
    case 'old':
      return 'clock';
    case 'with-photo':
      return 'photo';
    case 'reset':
      return 'arrow.counterclockwise';
    default:
      return 'line.3.horizontal.decrease.circle';
  }
}

export type AdvertisementSortModalScreenProps = AdvertisementSortModalProps & {
  title: string;
  closeLabel: string;
};

export const AdvertisementSortModalScreen = memo(function AdvertisementSortModalScreen({
  visible,
  options,
  selectedId,
  onSelect,
  onClose,
  title,
  closeLabel,
  testIDPrefix = 'advertisement-sort-modal',
}: AdvertisementSortModalScreenProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = React.useMemo(() => createAdvertisementSortModalStyles(theme.colors), [theme.colors]);
  const iconTint = theme.colors.advertisementListItemTitleAccent;

  const handleClose = React.useCallback(() => {
    Keyboard.dismiss();
    onClose();
  }, [onClose]);

  return (
    <ModalWrapper visible={visible} bottomSheet onClose={handleClose} backgroundColor="transparent">
      <ModalAppHeader title={title} closeLabel={closeLabel} onClose={handleClose} />

      <View style={styles.card} testID={`${testIDPrefix}-content`}>
        {options.map((option) => {
          const selected = option.id === selectedId;
          return (
            <Pressable
              key={option.id}
              onPress={() => {
                Keyboard.dismiss();
                onSelect(option.id);
              }}
              style={[styles.row, selected ? styles.rowSelected : undefined]}
              testID={`${testIDPrefix}-option-${option.id}`}
            >
              <SymbolView name={getOptionIconName(option.id)} size={16} tintColor={iconTint} style={styles.icon} />
              <View style={styles.labelCol}>
                <Typography weight={selected ? 'medium' : 'light'} style={styles.rowLabel}>
                  {option.label}
                </Typography>
              </View>
            </Pressable>
          );
        })}
      </View>
    </ModalWrapper>
  );
});

