import React, { memo, useMemo } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

import type { PaidServicesTopDaysModalOptionVm } from '../../types';

type TopDaysModalProps = {
  visible: boolean;
  title: string;
  closeLabel: string;
  options: readonly PaidServicesTopDaysModalOptionVm[];
  selected?: number;
  onPick: (days: number) => void;
  onClose: () => void;
};

export const TopDaysModal = memo(function TopDaysModal({
  visible,
  title,
  closeLabel,
  options,
  selected,
  onPick,
  onClose,
}: TopDaysModalProps) {
  const theme = useTheme<AppRestyleTheme>();
  const themed = useMemo(
    () =>
      StyleSheet.create({
        overlayTint: { backgroundColor: theme.colors.modalWrapperOverlayScrim },
        sheet: {
          backgroundColor: theme.colors.modalSheetCanvasBg,
          borderColor: theme.colors.borderSubtle,
        },
        modalTitle: { color: theme.colors.foregroundRegular },
        closeLabel: { color: theme.colors.highlightPrimary },
        card: {
          backgroundColor: theme.colors.backgroundSurface,
          borderColor: theme.colors.borderSubtle,
        },
        cardSelected: {
          borderColor: theme.colors.highlightPrimary,
          backgroundColor: theme.colors.modalRowSelectedWash,
        },
        duration: { color: theme.colors.foregroundRegular },
        costCaption: { color: theme.colors.foregroundSubdued },
        price: { color: theme.colors.foregroundSubdued },
        dots: { borderBottomColor: theme.colors.foregroundSubdued },
      }),
    [theme.colors],
  );

  if (!visible) {
    return null;
  }

  return (
    <Modal visible={visible} transparent animationType='fade' onRequestClose={onClose}>
      <View style={styles.overlayRoot} testID='paid-services-promotion-top-days-modal'>
        <Pressable
          style={[styles.backdropTap, themed.overlayTint]}
          onPress={onClose}
          accessibilityRole='button'
          testID='paid-services-promotion-top-days-modal-backdrop'
        />
        <View style={[styles.sheet, themed.sheet]}>
          <View style={styles.headerRow}>
            <Pressable
              onPress={onClose}
              hitSlop={12}
              accessibilityRole='button'
              accessibilityLabel={closeLabel}
              testID='paid-services-promotion-top-days-modal-close'>
              <Typography variant='body' weight='medium' style={themed.closeLabel}>
                {closeLabel}
              </Typography>
            </Pressable>
          </View>
          <Typography weight='bold' style={[styles.modalTitle, themed.modalTitle]}>
            {title}
          </Typography>
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps='handled'>
            {options.map((opt) => {
              const isSelected = selected === opt.days;
              return (
                <Pressable
                  key={opt.days}
                  onPress={() => onPick(opt.days)}
                  style={[styles.card, themed.card, isSelected ? [styles.cardSelected, themed.cardSelected] : null]}
                  testID={`paid-services-promotion-top-days-choice-${opt.days}`}>
                  <Typography weight='bold' style={[styles.duration, themed.duration]}>
                    {opt.durationLabel}
                  </Typography>
                  <View style={styles.costRow}>
                    <Typography variant='caption' style={[styles.costCaption, themed.costCaption]} numberOfLines={1}>
                      {opt.costCaptionLabel}
                    </Typography>
                    <View style={[styles.dots, themed.dots]} />
                    <Typography variant='caption' style={[styles.price, themed.price]} numberOfLines={1}>
                      {opt.priceLabel}
                    </Typography>
                  </View>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
});

const styles = StyleSheet.create({
  overlayRoot: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdropTap: {
    ...StyleSheet.absoluteFillObject,
  },
  sheet: {
    borderTopLeftRadius: ms(16),
    borderTopRightRadius: ms(16),
    borderWidth: StyleSheet.hairlineWidth,
    borderBottomWidth: 0,
    paddingHorizontal: s(16),
    paddingTop: vs(12),
    paddingBottom: vs(24),
    maxHeight: '88%',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: vs(8),
  },
  modalTitle: {
    fontSize: ms(18),
    lineHeight: vs(24),
    marginBottom: vs(14),
  },
  scroll: {
    flexGrow: 0,
  },
  scrollContent: {
    paddingBottom: vs(8),
    gap: vs(10),
  },
  card: {
    borderRadius: ms(12),
    borderWidth: 1,
    paddingVertical: vs(12),
    paddingHorizontal: s(14),
  },
  cardSelected: {
    borderWidth: 2,
  },
  duration: {
    fontSize: ms(16),
    lineHeight: vs(22),
    marginBottom: vs(8),
  },
  costRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(8),
  },
  costCaption: {
    flexShrink: 0,
    maxWidth: '46%',
  },
  dots: {
    flex: 1,
    minWidth: s(12),
    borderBottomWidth: 1,
    borderStyle: 'dashed',
    alignSelf: 'center',
    marginBottom: vs(3),
  },
  price: {
    flexShrink: 0,
  },
});
