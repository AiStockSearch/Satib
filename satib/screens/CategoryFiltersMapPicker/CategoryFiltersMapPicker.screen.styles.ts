import { StyleSheet } from 'react-native';
import { s, vs } from '@/utils/scale';

export const categoryFiltersMapPickerScreenStyles = StyleSheet.create({
  root: {
    flex: 1,
  },
  mapFill: {
    ...StyleSheet.absoluteFillObject,
  },
  topOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 20,
  },
  nearestControlsWrap: {
    position: 'absolute',
    left: s(12),
    right: s(12),
    zIndex: 19,
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(8),
  },
  nearestControlsLabel: {},
  nearestControlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(6),
  },
  nearestChip: {
    minWidth: s(30),
    borderRadius: s(14),
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: s(8),
    paddingVertical: vs(4),
    alignItems: 'center',
    justifyContent: 'center',
  },
  nearestChipLabel: {},
  explorePillWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    zIndex: 12,
    alignItems: 'center',
  },
  explorePill: {
    paddingVertical: vs(10),
    paddingHorizontal: s(18),
    borderRadius: s(22),
    borderWidth: StyleSheet.hairlineWidth,
    maxWidth: '88%',
  },
  explorePillLabel: {
    textAlign: 'center',
  },
  actions: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 18,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: s(12),
    paddingHorizontal: s(16),
    paddingTop: vs(12),
    paddingBottom: vs(12),
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  actionSecondary: {
    paddingVertical: vs(10),
    paddingHorizontal: s(12),
  },
  actionPrimary: {
    paddingVertical: vs(10),
    paddingHorizontal: s(16),
    borderRadius: s(8),
  },
  actionSecondaryLabel: {
  },
  actionPrimaryLabel: {
  },
});
