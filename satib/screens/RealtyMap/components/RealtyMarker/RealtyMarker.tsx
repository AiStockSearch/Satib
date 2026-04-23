import React, { memo, useMemo } from 'react';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { StyleSheet, Text, View } from 'react-native';

import type { MapMarker } from '@/api/ads/ads.types';
import { Typography } from '@/components/Typography';
import { shouldShowFavoriteHeart } from '@/screens/RealtyMap/domain/markerFavoriteSemantics';
import { resolveMarkerColorByRealtySubcategory } from '@/screens/RealtyMap/domain/markerColorSemantics';

type Props = {
  marker: Pick<MapMarker, 'listingId' | 'priceLabel' | 'subcategorySlug' | 'isFavorite'>;
};

export const RealtyMarker = memo(function RealtyMarker({ marker }: Props) {
  const { i18n } = useLingui();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        bubble: {
          minHeight: 34,
          minWidth: 62,
          borderRadius: 12,
          paddingHorizontal: 10,
          paddingVertical: 7,
          alignItems: 'center',
          justifyContent: 'center',
          borderColor: '#FFFFFF',
          borderWidth: 1,
        },
        price: {
          color: '#FFFFFF',
        },
        favoriteHeartWrap: {
          position: 'absolute',
          top: -7,
          right: -7,
          width: 16,
          height: 16,
          borderRadius: 8,
          backgroundColor: '#FF3B30',
          alignItems: 'center',
          justifyContent: 'center',
          borderWidth: 1,
          borderColor: '#FFFFFF',
        },
        favoriteHeartGlyph: {
          color: '#FFFFFF',
          fontSize: 9,
          lineHeight: 9,
        },
      }),
    [],
  );

  const markerColor = resolveMarkerColorByRealtySubcategory(marker.subcategorySlug);
  const shouldShowFavoriteIndicator = shouldShowFavoriteHeart(marker);
  const priceText = marker.priceLabel?.trim() || i18n._(t`Цена по запросу`);

  return (
    <View testID={`realty-marker-${marker.listingId}`} style={[styles.bubble, { backgroundColor: markerColor }]}>
      <Typography variant='caption' weight='semiBold' numberOfLines={1} style={styles.price}>
        {priceText}
      </Typography>
      {shouldShowFavoriteIndicator ? (
        <View testID='realty-marker-favorite-heart' style={styles.favoriteHeartWrap}>
          <Text style={styles.favoriteHeartGlyph}>{"\u2665"}</Text>
        </View>
      ) : null}
    </View>
  );
});
