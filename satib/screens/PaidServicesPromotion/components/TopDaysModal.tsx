import React, { memo, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { CtaButton } from '@/components/Molecules/CtaButton';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

type TopDaysModalProps = {
  visible: boolean;
  title: string;
  choices: readonly number[];
  selected?: number;
  confirmLabel: string;
  onSelect: (days: number) => void;
  onConfirm: () => void;
  onClose: () => void;
};

export const TopDaysModal = memo(function TopDaysModal({
  visible,
  title,
  choices,
  selected,
  confirmLabel,
  onSelect,
  onConfirm,
  onClose,
}: TopDaysModalProps) {
  const theme = useTheme<AppRestyleTheme>();
  const themed = useMemo(
    () =>
      StyleSheet.create({
        backdrop: {
          backgroundColor: 'rgba(0,0,0,0.35)',
        },
        sheet: {
          backgroundColor: theme.colors.modalSheetCanvasBg,
          borderColor: theme.colors.borderSubtle,
        },
        chip: {
          borderColor: theme.colors.borderSubtle,
          backgroundColor: theme.colors.modalRowMutedBg,
        },
        chipActive: {
          borderColor: theme.colors.highlightPrimary,
          backgroundColor: theme.colors.modalRowSelectedWash,
        },
        chipText: {
          color: theme.colors.foregroundRegular,
        },
        chipTextActive: {
          color: theme.colors.highlightPrimary,
        },
      }),
    [theme.colors],
  );

  if (!visible) {
    return null;
  }

  return (
    <View style={[styles.backdrop, themed.backdrop]} testID='paid-services-promotion-top-days-modal'>
      <Pressable style={StyleSheet.absoluteFill} onPress={onClose} testID='paid-services-promotion-top-days-modal-close' />
      <View style={[styles.sheet, themed.sheet]}>
        <Typography weight='semibold' style={styles.title}>
          {title}
        </Typography>
        <View style={styles.choices}>
          {choices.map((days) => {
            const isActive = selected === days;
            return (
              <Pressable
                key={days}
                style={[styles.chip, themed.chip, isActive ? [styles.chipActive, themed.chipActive] : null]}
                onPress={() => onSelect(days)}
                testID={`paid-services-promotion-top-days-choice-${days}`}>
                <Typography
                  weight={isActive ? 'semibold' : 'regular'}
                  style={[styles.chipText, themed.chipText, isActive ? themed.chipTextActive : null]}>
                  {`${days} дн.`}
                </Typography>
              </Pressable>
            );
          })}
        </View>
        <CtaButton
          testID='paid-services-promotion-top-days-confirm'
          label={confirmLabel}
          onPress={onConfirm}
          disabled={typeof selected !== 'number'}
          fullWidth
          size='m'
        />
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    paddingHorizontal: s(20),
    zIndex: 10,
  },
  sheet: {
    borderWidth: 1,
    borderRadius: ms(16),
    paddingHorizontal: s(16),
    paddingTop: vs(16),
    paddingBottom: vs(14),
    gap: vs(14),
  },
  title: {
    fontSize: ms(17),
    lineHeight: vs(22),
  },
  choices: {
    flexDirection: 'row',
    gap: s(8),
  },
  chip: {
    minWidth: s(72),
    borderRadius: ms(12),
    borderWidth: 1,
    paddingVertical: vs(8),
    paddingHorizontal: s(12),
    alignItems: 'center',
  },
  chipActive: {
    borderWidth: 1,
  },
  chipText: {
    fontSize: ms(14),
  },
});
