import { useLingui } from '@lingui/react';
import { useTheme } from '@shopify/restyle';
import React, { memo, useMemo } from 'react';
import { FlatList, Pressable, StyleSheet } from 'react-native';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ModalWrapper } from '@/wrapper/Modal/wrapper.modal';

import { categoryFiltersMapPickerLocationModalStyles as styles } from './CategoryFiltersMapPickerLocationModal.styles';
import type { CategoryFiltersMapPickerLocationModalProps } from './CategoryFiltersMapPickerLocationModal.types';

export const CategoryFiltersMapPickerLocationModal = memo(function CategoryFiltersMapPickerLocationModal({
  visible,
  title,
  closeLabel,
  options,
  onClose,
  onSelectOption,
  testID = 'category-map-picker-location-modal',
}: CategoryFiltersMapPickerLocationModalProps) {
  const { i18n } = useLingui();
  const { colors } = useTheme<AppRestyleTheme>();
  const themed = useMemo(
    () =>
      StyleSheet.create({
        sheet: {
          backgroundColor: colors.mapPickerChromeSurface,
        },
        title: {
          color: colors.mapPickerTextPrimary,
          borderBottomColor: colors.mapPickerChromeBorderSubtle,
        },
        row: {
          borderBottomColor: colors.mapPickerChromeBorderSubtle,
        },
        rowLabel: {
          color: colors.mapPickerTextSecondary,
        },
        closeLabel: {
          color: colors.mapPickerAccentPrimary,
        },
      }),
    [colors],
  );

  return (
    <ModalWrapper visible={visible} bottomSheet onClose={onClose} backgroundColor={colors.mapPickerChromeSurface}>
      <Pressable
        testID={testID}
        accessibilityRole="button"
        style={[styles.sheet, themed.sheet]}
        onPress={(e) => e.stopPropagation()}
      >
        <Typography variant="body" weight="semibold" style={[styles.title, themed.title]}>
          {title}
        </Typography>
        <FlatList
          data={options}
          extraData={i18n.locale}
          keyExtractor={(item) => item}
          keyboardShouldPersistTaps="handled"
          renderItem={({ item }) => (
            <Pressable
              accessibilityRole="button"
              testID={`category-map-picker-location-option-${item}`}
              style={[styles.row, themed.row]}
              onPress={() => {
                onSelectOption(item);
                onClose();
              }}
            >
              <Typography variant="body" style={[styles.rowLabel, themed.rowLabel]}>
                {item}
              </Typography>
            </Pressable>
          )}
        />
        <Pressable accessibilityRole="button" style={styles.close} onPress={onClose}>
          <Typography variant="body" style={[styles.closeLabel, themed.closeLabel]}>
            {closeLabel}
          </Typography>
        </Pressable>
      </Pressable>
    </ModalWrapper>
  );
});

