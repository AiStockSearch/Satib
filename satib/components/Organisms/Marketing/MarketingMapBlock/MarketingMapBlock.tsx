import React, { memo, useMemo } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import MapView, { Marker as RnmMarker, PROVIDER_GOOGLE } from 'react-native-maps';

import { MapPriceBubbleMarker } from '@/components/Molecules/MapPriceBubbleMarker';
import { MAP_PRICE_BUBBLE_MARKER_ANCHOR } from '@/components/Molecules/MapPriceBubbleMarker/MapPriceBubbleMarker.styles';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

import { MARKETING_MAP_PIN_SVG } from './MarketingMapBlock.assets';
import {
  MARKETING_MAP_GOOGLE_PREVIEW_LATITUDE_DELTA,
  MARKETING_MAP_GOOGLE_PREVIEW_LONGITUDE_DELTA,
} from './marketingMapPreview.constants';
import { MarketingMapCaption } from './MarketingMapCaption';
import { MarketingMapPin } from './MarketingMapPin';

export type MarketingMapBlockProps = {
  caption: string;
  /** Текст в голубом пузырьке рядом с пином; иначе берётся из caption (до «•»). */
  markerLabel?: string;
  /** Когда `true` и заданы конечные координаты — read-only `MapView` (Google на Android) + маркер. */
  useYandexMap?: boolean;
  latitude?: number;
  longitude?: number;
  testID?: string;
};

function isFiniteCoordinate(value: number | undefined): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

export const MarketingMapBlock = memo(function MarketingMapBlock({
  caption,
  markerLabel: markerLabelProp,
  useYandexMap = false,
  latitude,
  longitude,
  testID,
}: MarketingMapBlockProps) {
  const { colors } = useTheme<AppRestyleTheme>();
  const mapViewProvider = Platform.OS === 'android' ? PROVIDER_GOOGLE : undefined;
  const bubbleLabel = useMemo(() => {
    if (markerLabelProp != null && markerLabelProp.trim().length > 0) {
      return markerLabelProp.trim();
    }
    const trimmed = caption.trim();
    if (!trimmed) {
      return '—';
    }
    const chunk = trimmed.split('•')[0]?.trim();
    return chunk && chunk.length > 0 ? chunk : trimmed;
  }, [caption, markerLabelProp]);

  const showLiveMap =
    useYandexMap === true && isFiniteCoordinate(latitude) && isFiniteCoordinate(longitude);

  return (
    <View style={[styles.root]} testID={testID}>
      {showLiveMap ? (
        <MapView
          testID={testID ? `${testID}-gmap` : undefined}
          style={styles.mapFill}
          provider={mapViewProvider}
          initialRegion={{
            latitude,
            longitude,
            latitudeDelta: MARKETING_MAP_GOOGLE_PREVIEW_LATITUDE_DELTA,
            longitudeDelta: MARKETING_MAP_GOOGLE_PREVIEW_LONGITUDE_DELTA,
          }}
          scrollEnabled={false}
          zoomEnabled={false}
          rotateEnabled={false}
          pitchEnabled={false}
          toolbarEnabled={false}
        >
          <RnmMarker
            coordinate={{ latitude, longitude }}
            anchor={MAP_PRICE_BUBBLE_MARKER_ANCHOR}
            tracksViewChanges={false}
          >
            <View pointerEvents='none' collapsable={false}>
              <MapPriceBubbleMarker
                label={bubbleLabel}
                widthDp={s(96)}
                testID={testID ? `${testID}-gmap-bubble` : undefined}
              />
            </View>
          </RnmMarker>
        </MapView>
      ) : (
        <>
          <View style={[styles.map, { backgroundColor: colors.marketingMapOverlayTint }]} />
          <View style={styles.markersCluster} pointerEvents='none'>
            <MarketingMapPin layout='inline' xml={MARKETING_MAP_PIN_SVG} />
            <View style={styles.bubbleGap} />
            <MapPriceBubbleMarker label={bubbleLabel} widthDp={s(96)} testID={testID ? `${testID}-bubble` : undefined} />
          </View>
        </>
      )}
      <MarketingMapCaption caption={caption} testID={testID ? `${testID}-caption` : undefined} />
    </View>
  );
});

const styles = StyleSheet.create({
  root: {
    marginTop: vs(20),
    marginBottom: vs(32),
    borderRadius: ms(8),
    overflow: 'hidden',
    height: vs(343),
  },
  map: {
    ...StyleSheet.absoluteFillObject,
    height: vs(343),
  },
  mapFill: {
    ...StyleSheet.absoluteFillObject,
    height: vs(343),
  },
  markersCluster: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 2,
    elevation: 6,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: vs(36),
  },
  bubbleGap: {
    width: s(4),
  },
});
