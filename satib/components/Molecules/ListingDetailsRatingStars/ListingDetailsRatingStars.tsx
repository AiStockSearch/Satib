import { useTheme } from '@shopify/restyle';
import { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { SvgXml } from 'react-native-svg';

import type { AppRestyleTheme } from '@/theme';
import { s } from '@/utils/scale';

const STAR_SIZE = s(16);
/** Material-style star path in 24×24 viewBox (same silhouette for fill and stroke). */
const STAR_PATH_D =
  'M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z';

function buildStarSvg(filled: boolean, color: string): string {
  if (filled) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><path fill="${color}" d="${STAR_PATH_D}"/></svg>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><path fill="none" stroke="${color}" stroke-width="1.35" stroke-linejoin="round" d="${STAR_PATH_D}"/></svg>`;
}

export type ListingDetailsRatingStarsProps = {
  filledStars: number;
  hasRating: boolean;
  testID?: string;
};

import { colors as colorsConstants } from '@/constants/Colors';
/**
 * Кроссплатформенные звёзды рейтинга (SVG), цвета из семантики listing details.
 */
export const ListingDetailsRatingStars = memo(function ListingDetailsRatingStars({
  filledStars,
  hasRating,
  testID = 'listing-details-rating-stars',
}: ListingDetailsRatingStarsProps) {
  const theme = useTheme<AppRestyleTheme>();
  const items = useMemo(() => {
    return [0, 1, 2, 3, 4].map((index) => {
      const filled = hasRating && index < filledStars;
      const color = filled
        ? theme.colors.listingDetailsStarOn
        : hasRating
          ? colorsConstants.mainColor.text
          : theme.colors.listingDetailsStarEmpty;
      return { key: index, xml: buildStarSvg(filled, color) };
    });
  }, [filledStars, hasRating, theme.colors]);

  return (
    <View style={styles.row} testID={testID} accessible={false}>
      {items.map((it) => (
        <SvgXml key={it.key} xml={it.xml} width={STAR_SIZE} height={STAR_SIZE} />
      ))}
    </View>
  );
});

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: s(2) },
});
