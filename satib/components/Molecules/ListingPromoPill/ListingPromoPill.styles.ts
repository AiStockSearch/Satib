import { StyleSheet } from 'react-native';

import { s, vs } from '@/utils/scale';

import type { ListingPromoPillSizePreset } from './ListingPromoPill.types';

/** Pixel size for `SvgXml` width/height (matches grid badge icon). */
export const LISTING_PROMO_PILL_ICON_SIZE = vs(10);

export function createListingPromoPillStyles(preset: ListingPromoPillSizePreset) {
  if (preset === 'cover') {
    return StyleSheet.create({
      root: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: s(4),
        paddingHorizontal: s(6),
        paddingVertical: vs(4),
        borderRadius: s(999),
        borderWidth: StyleSheet.hairlineWidth,
        shadowColor: '#000',
        shadowOpacity: 0.25,
        shadowRadius: 3,
        shadowOffset: { width: 0, height: 1 },
        elevation: 3,
      },
      label: {
        fontSize: s(12),
        lineHeight: vs(12),
      },
    });
  }

  return StyleSheet.create({
    root: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: s(4),
      paddingHorizontal: s(6),
      paddingVertical: vs(4),
      borderRadius: s(999),
      borderWidth: StyleSheet.hairlineWidth,
    },
    label: {
      fontSize: s(12),
      lineHeight: vs(12),
    },
  });
}
