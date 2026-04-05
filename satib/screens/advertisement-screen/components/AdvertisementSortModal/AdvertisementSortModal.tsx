import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { useTheme } from '@shopify/restyle';
import React, { memo, useMemo } from 'react';
import { Keyboard, Pressable, ScrollView, StyleSheet, View } from 'react-native';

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
      minHeight: vs(32),
      borderRadius: 10,
      justifyContent: 'center',
      paddingHorizontal: s(12),
      width: '100%',
    },
    rowSelected: {
      backgroundColor: colors.notificationFeedTrayNeutral,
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
                <Typography weight={selected ? 'medium' : 'light'} style={styles.rowLabel}>
                  {option.label}
                </Typography>
              </Pressable>
            );
          })}
    </ModalWrapper>
  );
});
