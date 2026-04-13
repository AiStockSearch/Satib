import React, { memo, useMemo } from 'react';
import { View } from 'react-native';
import { SvgXml } from 'react-native-svg';

import { Typography } from '@/components/Typography';

import { LISTING_PROMO_CROWN_SVG } from './badgeIconCrownXml';
import { LISTING_PROMO_LIGHTNING_SVG } from './badgeIconLightningXml';
import {
  createListingPromoPillStyles,
  LISTING_PROMO_PILL_ICON_SIZE,
} from './ListingPromoPill.styles';
import type { ListingPromoPillProps } from './ListingPromoPill.types';

export const ListingPromoPill = memo(function ListingPromoPill({
  label,
  iconKind,
  backgroundColor,
  textColor,
  borderColor,
  testID,
  sizePreset = 'grid',
}: ListingPromoPillProps) {
  const styles = useMemo(() => createListingPromoPillStyles(sizePreset), [sizePreset]);

  return (
    <View style={[styles.root, { backgroundColor, borderColor }]} testID={testID}>
      {iconKind === 'lightning' ? (
        <View testID={`${testID}-icon`}>
          <SvgXml
            xml={LISTING_PROMO_LIGHTNING_SVG}
            width={LISTING_PROMO_PILL_ICON_SIZE}
            height={LISTING_PROMO_PILL_ICON_SIZE}
          />
        </View>
      ) : null}
      {iconKind === 'crown' ? (
        <View testID={`${testID}-icon`}>
          <SvgXml
            xml={LISTING_PROMO_CROWN_SVG}
            width={LISTING_PROMO_PILL_ICON_SIZE}
            height={LISTING_PROMO_PILL_ICON_SIZE}
          />
        </View>
      ) : null}
      <Typography weight='semibold' numberOfLines={1} style={[styles.label, { color: textColor }]}>
        {label}
      </Typography>
    </View>
  );
});
