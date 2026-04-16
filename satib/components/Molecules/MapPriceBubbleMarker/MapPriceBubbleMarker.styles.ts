import { StyleSheet } from 'react-native';

import { s } from '@/utils/scale';

/** Нормализованная точка «носка» пузырька (совпадает с кончиком хвоста в макете). */
export const MAP_PRICE_BUBBLE_MARKER_ANCHOR = { x: 0.5, y: 0.746 } as const;

export const BUBBLE_BASE_WIDTH = 137;
export const BUBBLE_BASE_HEIGHT = 54;

export const mapPriceBubbleMarkerStyles = StyleSheet.create({
  shadowWrap: {
    alignItems: 'center',
    shadowColor: '#1f4c69',
    shadowOffset: { width: 0, height: s(4) },
    shadowOpacity: 0.25,
    shadowRadius: s(4),
    elevation: 6,
    zIndex: 0
  },
  bubble: {
    position: 'relative',
    overflow: 'visible',
  },
  labelWrapBase: {
    position: 'absolute',
    left: 0,
    right: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {
    color: '#FFFFFF',
    textAlign: 'center',
  },
});
