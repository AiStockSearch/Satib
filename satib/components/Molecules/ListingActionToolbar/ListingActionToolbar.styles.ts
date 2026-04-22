import { StyleSheet } from 'react-native';

import { colors as colorsConstants } from '@/constants/Colors';
import { s, vs } from '@/utils/scale';

export const listingActionToolbarStyles = StyleSheet.create({
  container: {
    gap: vs(10),
    flex:1,
  },
  showOnMapWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: s(10),
  },
  buttonWrap: {
    position: 'relative',
    flex: 1,
    minHeight: vs(40),
  },
  sortActiveDot: {
    position: 'absolute',
    width: s(8),
    height: s(8),
    borderRadius: s(4),
    top: -s(2),
    right: -s(2),
    backgroundColor: colorsConstants.dangerPrimary.text,
  },
  filtersActiveDot: {
    position: 'absolute',
    minHeight: s(20),
    minWidth: s(20),
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: s(5),
    paddingVertical: vs(2),
    borderRadius: s(40),
    top: -s(4),
    right: -s(4),
    backgroundColor: colorsConstants.dangerPrimary.text,
  },
});
