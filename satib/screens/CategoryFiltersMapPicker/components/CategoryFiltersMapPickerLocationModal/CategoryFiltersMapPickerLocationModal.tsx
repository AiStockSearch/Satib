import { useTheme } from '@shopify/restyle';
import React, { memo, useMemo } from 'react';
import { FlatList, Modal, Pressable, StyleSheet, View } from 'react-native';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { categoryFiltersMapPickerLocationModalStyles as styles } from './CategoryFiltersMapPickerLocationModal.styles';
import type { CategoryFiltersMapPickerLocationModalProps } from './CategoryFiltersMapPickerLocationModal.types';

export const CategoryFiltersMapPickerLocationModal = memo(function CategoryFiltersMapPickerLocationModal({
  visible,
  title,
  closeLabel,
  options,
  onRequestClose,
  onSelectOption,
}: CategoryFiltersMapPickerLocationModalProps) {
  const { colors } = useTheme<AppRestyleTheme>();
  const themed = useMemo(
    () =>
      StyleSheet.create({
        backdrop: {
          backgroundColor: colors.mapPickerChromeBackdrop,
        },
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
    [colors]
  );
  return (
    <Modal
      visible={visible}
      animationType='slide'
      transparent
      onRequestClose={onRequestClose}
      testID='category-map-picker-location-modal'
    >
      <Pressable style={[styles.backdrop, themed.backdrop]} onPress={onRequestClose} accessibilityRole='button'>
        <Pressable style={[styles.sheet, themed.sheet]} onPress={(e) => e.stopPropagation()}>
          <Typography variant='body' weight='semibold' style={[styles.title, themed.title]}>
            {title}
          </Typography>
          <FlatList
            data={options}
            keyExtractor={(item) => item}
            keyboardShouldPersistTaps='handled'
            renderItem={({ item }) => (
              <Pressable
                accessibilityRole='button'
                testID={`category-map-picker-location-option-${item}`}
                style={[styles.row, themed.row]}
                onPress={() => {
                  onSelectOption(item);
                  onRequestClose();
                }}
              >
                <Typography variant='body' style={[styles.rowLabel, themed.rowLabel]}>
                  {item}
                </Typography>
              </Pressable>
            )}
          />
          <Pressable accessibilityRole='button' style={styles.close} onPress={onRequestClose}>
            <Typography variant='body' style={[styles.closeLabel, themed.closeLabel]}>
              {closeLabel}
            </Typography>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
});
