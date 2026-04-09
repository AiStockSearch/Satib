import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { useTheme } from '@shopify/restyle';
import React, { memo, useMemo } from 'react';
import { Keyboard, Pressable, StyleSheet, View } from 'react-native';
import { SymbolView } from 'expo-symbols';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';
import { ModalWrapper } from '@/wrapper/Modal/wrapper.modal';

import { ModalAppHeader } from '@/components/Molecules/Modal';
import type { AdvertisementSortModalProps } from './AdvertisementSortModal.types';

function createStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    card: {
      paddingHorizontal: s(20),
      paddingBottom: vs(24),
      paddingTop: vs(8),
      // maxHeight: vs(360),
    },
    scroll: {
      maxHeight: vs(280),
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: s(10),
      minHeight: vs(32),
      borderRadius: 10,
      justifyContent: 'flex-start',
      paddingHorizontal: s(12),
      width: '100%',
    },
    rowSelected: {
      backgroundColor: colors.notificationFeedTrayNeutral,
    },
    icon: {
      width: s(18),
      height: s(18),
      alignItems: 'center',
      justifyContent: 'center',
    },
    labelCol: {
      flex: 1,
      minWidth: 0,
      justifyContent: 'center',
    },
    rowLabel: {
      color: colors.listingDetailsTextPrimary,
      fontSize: s(14),
      fontWeight: '600',
    },
    contentContainer: {
      gap: vs(4),
    },
  });
}

function getOptionIconName(optionId: string) {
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

export const AdvertisementSortModal = memo(function AdvertisementSortModal({
  visible,
  options,
  selectedId,
  onSelect,
  onClose,
}: AdvertisementSortModalProps) {
  const { i18n } = useLingui();
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createStyles(theme.colors), [theme.colors]);
  const iconAccent = theme.colors.advertisementListItemTitleAccent;

  const handleClose = () => {
    Keyboard.dismiss();
    onClose();
  };

  return (
    <ModalWrapper visible={visible} bottomSheet onClose={handleClose} backgroundColor={theme.colors.modalSheetCanvasBg}>
        <ModalAppHeader
          title={i18n._(t`Сортировка`)}
          closeLabel={i18n._(t`Закрыть`)}
          onClose={handleClose}
        />
          {options.map((option) => {
            const selected = option.id === selectedId;
            const iconTint = iconAccent;
            return (
              <Pressable
                key={option.id}
                onPress={() => {
                  Keyboard.dismiss();
                  onSelect(option.id);
                }}
                style={[styles.row, selected && styles.rowSelected]}
                testID={`advertisement-sort-modal-option-${option.id}`}
              >
                <SymbolView name={getOptionIconName(option.id) as any} size={16} tintColor={iconTint} style={styles.icon} />
                <View style={styles.labelCol}>
                  <Typography
                    weight={selected ? 'medium' : 'light'}
                    style={styles.rowLabel}
                  >
                    {option.label}
                  </Typography>
                </View>
              </Pressable>
            );
          })}
    </ModalWrapper>
  );
});
