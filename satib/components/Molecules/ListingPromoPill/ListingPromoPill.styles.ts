import { StyleSheet } from 'react-native';

import { s, vs } from '@/utils/scale';
import { colors as colorsConstants } from '@/constants/Colors';
import type { ListingPromoPillSizePreset } from './ListingPromoPill.types';

/** Pixel size for `SvgXml` width/height (matches grid badge icon). */
export const LISTING_PROMO_PILL_ICON_SIZE = vs(10);

/** RN shadow для пресета cover (не из пользовательского ввода). */
const LISTING_PROMO_PILL_COVER_SHADOW = {
  shadowColor: '#000000',
  shadowOpacity: 0.25,
  shadowRadius: 3,
  shadowOffset: { width: 0, height: 1 },
  elevation: 3,
} as const;

export type ListingPromoPillThemeColors = {
  backgroundColor: string;
  borderColor: string;
  textColor: string;
};

export function createListingPromoPillStyles(
  preset: ListingPromoPillSizePreset,
) {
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
        backgroundColor: colorsConstants.footerLink.background,
        borderColor: colorsConstants.footerLink.background,
        ...LISTING_PROMO_PILL_COVER_SHADOW,
      },
      label: {
        fontSize: s(12),
        lineHeight: vs(12),
        color: colorsConstants.mainColor.text,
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
      borderRadius: s(9),
      borderWidth: StyleSheet.hairlineWidth,
      backgroundColor: colorsConstants.footerLink.background,
      borderColor: colorsConstants.footerLink.background,
    },
    label: {
      fontSize: s(10),
      lineHeight: vs(10),
      color: colorsConstants.mainColor.text,
    },
  });
}
