import { StyleSheet } from 'react-native';
import { s, vs } from '@/utils/scale';

export const categoryFiltersMapPickerMarkerCardStyles = StyleSheet.create({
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
  markerCardTitleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: s(8),
  },
});
