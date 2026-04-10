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
  topBarWrap: {
    position: 'absolute',
    top: vs(52),
    left: s(12),
    right: s(12),
    zIndex: 1000,
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(8),
  },
  topBarBackBtn: {
    width: s(42),
    height: s(42),
    borderRadius: s(10),
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topBarSearchWrap: {
    flex: 1,
    minHeight: s(42),
    borderRadius: s(10),
    borderWidth: StyleSheet.hairlineWidth,
    justifyContent: 'center',
    paddingHorizontal: s(10),
  },
  topBarInput: {
    paddingVertical: 0,
    fontSize: s(14),
    lineHeight: s(18),
  },
  topBarFilterBtn: {
    width: s(42),
    height: s(42),
    borderRadius: s(10),
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapControlsColumn: {
    position: 'absolute',
    right: s(8),
    bottom: s(158),
    gap: vs(8),
    alignItems: 'center',
  },
  mapControlBtn: {
    width: s(44),
    height: s(44),
    zIndex: 1000,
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
  markerCardOverlay: {
    position: 'absolute',
    left: s(8),
    right: s(8),
    bottom: vs(10),
    zIndex: 1000,
  },
  markerCardSlide: {
    paddingRight: s(8),
  },
  markerCardMedia: {
    height: vs(100),
    borderTopLeftRadius: s(10),
    borderTopRightRadius: s(10),
    overflow: 'hidden',
  },
  markerCardMediaItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  markerCardMediaLabel: {
    textAlign: 'center',
  },
  markerCardBody: {
    borderBottomLeftRadius: s(10),
    borderBottomRightRadius: s(10),
    paddingHorizontal: s(10),
    paddingVertical: vs(8),
    gap: vs(4),
  },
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
