import { StyleSheet } from 'react-native';
import { s, vs } from '@/utils/scale';

export const categoryFiltersMapPickerMapCanvasStyles = StyleSheet.create({
  canvas: {
    flex: 1,
    position: 'relative',
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  mapControlsColumn: {
    position: 'absolute',
    right: s(8),
    bottom: s(8),
    gap: vs(8),
    alignItems: 'center',
  },
  mapControlBtn: {
    width: s(44),
    height: s(44),
    borderRadius: s(10),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: StyleSheet.hairlineWidth,
  },
  mapControlLabel: {
    fontSize: s(22),
    fontWeight: '600',
    lineHeight: s(26),
  },
  presetButton: {
    position: 'absolute',
    left: s(8),
    right: s(8),
    bottom: s(8),
    borderRadius: s(8),
    minHeight: vs(34),
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: s(8),
  },
  presetButtonLabel: {},
  mapHint: {
    position: 'absolute',
    top: s(8),
    left: s(8),
    right: s(56),
    pointerEvents: 'none',
  },
  mapHintLabel: {
    fontSize: s(11),
    lineHeight: s(14),
  },
  mapHintLabelSecond: {
    marginTop: vs(4),
  },
});
