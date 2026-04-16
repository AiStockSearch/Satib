import { StyleSheet } from 'react-native';
import { s } from '@/utils/scale';

/** Совпадает с хвостом пузырька в viewBox (0–54). */
export const MAP_CLUSTER_BUBBLE_ANCHOR = { x: 0.5, y: 0.72 } as const;

export const CLUSTER_BUBBLE_BASE_WIDTH = 159;
export const CLUSTER_BUBBLE_BASE_HEIGHT = 54;

export const mapClusterBubbleMarkerStyles = StyleSheet.create({
  shadowWrap: {
    alignItems: 'center',
    shadowColor: '#1f4c69',
    shadowOffset: { width: 0, height: s(4) },
    shadowOpacity: 0.25,
    shadowRadius: s(4),
    elevation: 6,
    zIndex:0
  },
  bubble: {
    position: 'relative',
    overflow: 'visible',
  },
  overlayRow: {
    position: 'absolute',
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
  },
  badge: {
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeCount: {
    color: '#4CB1F3',
    fontWeight: '700',
  },
  priceText: {
    color: '#fff',
    fontWeight: '600',
    flexShrink: 1,
  },
});
