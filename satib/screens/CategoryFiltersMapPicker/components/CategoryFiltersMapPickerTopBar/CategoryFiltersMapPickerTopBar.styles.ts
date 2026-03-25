import { StyleSheet } from 'react-native';
import { s, vs } from '@/utils/scale';

export const categoryFiltersMapPickerTopBarStyles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: s(10),
    paddingBottom: vs(8),
    gap: s(8),
  },
  backBtn: {
    width: s(40),
    height: s(40),
    borderRadius: s(10),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: StyleSheet.hairlineWidth,
  },
  regionSplit: {
    flex: 1,
    flexDirection: 'row',
    minHeight: vs(40),
    borderRadius: s(10),
    borderWidth: StyleSheet.hairlineWidth,
    overflow: 'hidden',
  },
  cityPart: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: s(10),
  },
  districtPart: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: s(10),
    borderLeftWidth: StyleSheet.hairlineWidth,
  },
  cityText: {},
  districtText: {},
  districtPlaceholder: {},
  filterBtn: {
    width: s(44),
    height: s(44),
    borderRadius: s(10),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: StyleSheet.hairlineWidth,
  },
  badge: {
    position: 'absolute',
    top: s(2),
    right: s(2),
    minWidth: s(18),
    height: s(18),
    borderRadius: s(9),
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: s(4),
  },
  badgeText: {
    fontSize: s(10),
    fontWeight: '700',
  },
});
