import { useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { useTheme } from '@shopify/restyle';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';
import { categoryFiltersMapPickerScreenStyles as base } from './CategoryFiltersMapPicker.screen.styles';

export function useCategoryFiltersMapPickerScreenMergedStyles() {
  const theme = useTheme<AppRestyleTheme>();
  return useMemo(
    () =>
      StyleSheet.create({
        root: { ...base.root, backgroundColor: theme.colors.backgroundRegular },
        mapFill: base.mapFill,
        topOverlay: base.topOverlay,
        nearestControlsWrap: base.nearestControlsWrap,
        nearestControlsLabel: {
          ...base.nearestControlsLabel,
          color: theme.colors.foregroundOff,
        },
        nearestControlsRow: base.nearestControlsRow,
        nearestChip: {
          ...base.nearestChip,
          backgroundColor: theme.colors.backgroundSurface,
          borderColor: theme.colors.borderSubtle,
        },
        nearestChipLabel: {
          ...base.nearestChipLabel,
          color: theme.colors.foregroundRegular,
        },
        explorePillWrap: base.explorePillWrap,
        explorePill: {
          ...base.explorePill,
          backgroundColor: theme.colors.backgroundSurface,
          borderColor: theme.colors.borderSubtle,
        },
        explorePillLabel: {
          ...base.explorePillLabel,
          color: theme.colors.foregroundRegular,
        },
        actions: {
          ...base.actions,
          backgroundColor: theme.colors.backgroundSurface,
          borderTopColor: theme.colors.borderSubtle,
        },
        actionSecondary: base.actionSecondary,
        actionPrimary: {
          ...base.actionPrimary,
          backgroundColor: theme.colors.highlightPrimary,
        },
        actionSecondaryLabel: {
          ...base.actionSecondaryLabel,
          color: theme.colors.foregroundOff,
        },
        actionPrimaryLabel: {
          ...base.actionPrimaryLabel,
          color: theme.colors.foregroundContrasting,
        },
        coordinatePanel: {
          position: 'absolute',
          left: s(12),
          right: s(12),
          zIndex: 10,
          paddingHorizontal: s(10),
          paddingVertical: vs(8),
          borderRadius: s(10),
          backgroundColor: theme.colors.backgroundSurface,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: theme.colors.borderSubtle,
          gap: vs(6),
        },
        coordinateLabel: {
          color: theme.colors.foregroundOff,
          fontSize: s(11),
        },
        coordinateInput: {
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: theme.colors.borderSubtle,
          borderRadius: s(6),
          paddingHorizontal: s(8),
          paddingVertical: vs(6),
          color: theme.colors.foregroundRegular,
          backgroundColor: theme.colors.backgroundRegular,
        },
      }),
    [theme]
  );
}

export type CategoryFiltersMapPickerScreenMergedStyles = ReturnType<
  typeof useCategoryFiltersMapPickerScreenMergedStyles
>;
