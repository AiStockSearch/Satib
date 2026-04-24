import React, { memo } from 'react';
import { View } from 'react-native';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import type { MapMarker } from '@/api/ads/ads.types';
import { shouldShowFavoriteHeart } from '@/screens/RealtyMap/domain/markerFavoriteSemantics';

import { RealtyMarkerBubble } from './RealtyMarkerBubble';

type Props = {
  marker: Pick<MapMarker, 'listingId' | 'priceLabel' | 'subcategorySlug' | 'isFavorite'>;
};

export const RealtyMarker = memo(function RealtyMarker({ marker }: Props) {
  const { i18n } = useLingui();
  const shouldShowFavoriteIndicator = shouldShowFavoriteHeart(marker);
  const priceText = marker.priceLabel?.trim() || i18n._(t`Цена по запросу`);

  return (
    <View>
      <RealtyMarkerBubble
        variant={shouldShowFavoriteIndicator ? 'favorite' : 'default'}
        label={priceText}
        testID={`realty-marker-${marker.listingId}`}
      />
      {shouldShowFavoriteIndicator ? <View testID='realty-marker-favorite-heart' /> : null}
    </View>
  );
});
