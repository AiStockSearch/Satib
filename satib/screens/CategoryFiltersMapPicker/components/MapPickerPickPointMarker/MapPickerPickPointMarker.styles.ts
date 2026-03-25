import { StyleSheet } from 'react-native';
import { s, vs } from '@/utils/scale';

/** Якорь маркера: кончик «хвоста» в точке на карте. */
export const MAP_PICKER_PICK_POINT_ANCHOR = { x: 0.5, y: 1 } as const;

export const mapPickerPickPointMarkerStyles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
  },
  disc: {
    width: s(34),
    height: s(34),
    borderRadius: s(17),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: StyleSheet.hairlineWidth,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.22,
    shadowRadius: 3,
    elevation: 4,
  },
  glyph: {
    fontSize: s(15),
    marginTop: -vs(1),
  },
  tail: {
    width: 0,
    height: 0,
    marginTop: -vs(2),
    borderLeftWidth: s(6),
    borderRightWidth: s(6),
    borderTopWidth: vs(8),
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
  },
});
