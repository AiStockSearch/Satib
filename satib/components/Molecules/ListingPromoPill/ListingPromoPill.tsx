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

const ICON_XML = {
  lightning: LISTING_PROMO_LIGHTNING_SVG,
  crown: LISTING_PROMO_CROWN_SVG,
} as const;

export const ListingPromoPill = memo(function ListingPromoPill({
  label,
  iconKind,
  backgroundColor,
  textColor,
  borderColor,
  testID,
  sizePreset = 'grid',
  accessibilityLabel,
}: ListingPromoPillProps) {
  const styles = useMemo(
    () =>
      createListingPromoPillStyles(sizePreset, {
        backgroundColor,
        borderColor,
        textColor,
      }),
    [sizePreset, backgroundColor, borderColor, textColor]
  );

  const iconXml = iconKind === 'none' ? null : ICON_XML[iconKind];

  return (
    <View
      accessible
      accessibilityRole='text'
      accessibilityLabel={accessibilityLabel ?? label}
      style={styles.root}
      testID={testID}
    >
      {iconXml ? (
        <View testID={`${testID}-icon`}>
          <SvgXml
            xml={iconXml}
            width={LISTING_PROMO_PILL_ICON_SIZE}
            height={LISTING_PROMO_PILL_ICON_SIZE}
          />
        </View>
      ) : null}
      <Typography numberOfLines={1} style={styles.label} weight='regular'>
        {label}
      </Typography>
    </View>
  );
});
