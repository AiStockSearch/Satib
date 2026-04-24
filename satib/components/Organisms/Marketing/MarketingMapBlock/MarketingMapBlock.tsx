import { memo, useMemo, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Marker, Yamap, type YamapRef } from 'react-native-yamap-plus';

import { MapPriceBubbleMarker } from '@/components/Molecules/MapPriceBubbleMarker';
import { MAP_PRICE_BUBBLE_MARKER_ANCHOR } from '@/components/Molecules/MapPriceBubbleMarker/MapPriceBubbleMarker.styles';
import { createMapEngineAdapter, createMapService, type MapLatLngBounds } from '@/core/maps/fabric';
import { ms, s, vs } from '@/utils/scale';

import { MarketingMapCaption } from './MarketingMapCaption';
import {
  MARKETING_MAP_OFFICE_MARKERS,
  type MarketingMapOfficeMarker,
} from './marketingMapPreview.constants';

export type MarketingMapBlockProps = {
  latitude?: number;
  longitude?: number;
  testID?: string;
};

export const MarketingMapBlock = memo(function MarketingMapBlock({
  testID,
}: MarketingMapBlockProps) {
  const mapRef = useRef<YamapRef | null>(null);
  const mapServiceRef = useRef(
    createMapService({
      debugScreen: 'MarketingMapBlock',
      debugEngineKind: 'react-native-yamap-plus',
    }),
  );
  const [state, setState] = useState<MarketingMapOfficeMarker | undefined>(undefined);
  const mapEngineAdapter = useMemo(
    () =>
      createMapEngineAdapter({
        kind: 'react-native-yamap-plus',
        getYamapMap: () =>
          mapRef.current as unknown as {
            setCenter?: (center: { lat: number; lon: number }, zoom?: number) => void;
            fitAllMarkers?: (points: Array<{ lat: number; lon: number }>) => void;
            getVisibleRegion?: () => Promise<{
              topLeft?: { lat: number; lon: number };
              bottomRight?: { lat: number; lon: number };
            } | null>;
          },
      }),
    [],
  );
  const officeBounds = useMemo<MapLatLngBounds | null>(() => {
    if (MARKETING_MAP_OFFICE_MARKERS.length === 0) {
      return null;
    }
    const latitudes = MARKETING_MAP_OFFICE_MARKERS.map((item) => item.latitude);
    const longitudes = MARKETING_MAP_OFFICE_MARKERS.map((item) => item.longitude);
    return {
      northEast: {
        latitude: Math.max(...latitudes),
        longitude: Math.max(...longitudes),
      },
      southWest: {
        latitude: Math.min(...latitudes),
        longitude: Math.min(...longitudes),
      },
    };
  }, []);

  const onMapReady = () => {
    if (officeBounds) {
      mapServiceRef.current.enqueuePostReadyRequest({
        id: 'marketing-map-fit-bounds',
        run: () => mapEngineAdapter.fitBounds(officeBounds, { animated: true }),
      });
    }
    mapServiceRef.current.markMapReady();
    mapServiceRef.current.flushPostReadyRequests();
  };

  return (
    <View style={[styles.root]} testID={testID}>
      <Yamap
        ref={mapRef}
        testID={testID ? `${testID}-rnm-map` : undefined}
        style={styles.mapFill}
        initialRegion={{
          lat: MARKETING_MAP_OFFICE_MARKERS[0]?.latitude ?? 55.7558,
          lon: MARKETING_MAP_OFFICE_MARKERS[0]?.longitude ?? 37.6176,
          zoom: 12,
        }}
        onMapLoaded={onMapReady}
        rotateGesturesDisabled
        tiltGesturesDisabled
      >
        {MARKETING_MAP_OFFICE_MARKERS.map((item, index) => (
          <Marker
            key={[item.latitude, item.longitude].join('-')}
            testID={testID ? `${testID}-marker-${index}` : undefined}
            point={{ lat: item.latitude, lon: item.longitude }}
            onPress={() => {
              if (state?.latitude === item.latitude && state?.longitude === item.longitude) return;
              mapServiceRef.current.enqueuePostReadyRequest({
                id: `marketing-map-center-${index}`,
                run: () =>
                  mapEngineAdapter.setCenter(
                    { latitude: item.latitude, longitude: item.longitude },
                    16,
                  ),
              });
              mapServiceRef.current.flushPostReadyRequests();
              setState({
                ...item,
                address: item.address.split(',').slice(1, 6).join(','),
              });
            }}
            anchor={MAP_PRICE_BUBBLE_MARKER_ANCHOR}
          >
            <View pointerEvents='none' collapsable={false}>
              <MapPriceBubbleMarker
                label={item.address.split(',').slice(2, 3).join(',')}
                widthDp={s(96)}
                testID={testID ? `${testID}-rnm-bubble` : undefined}
              />
            </View>
          </Marker>
        ))}
      </Yamap>
      {state?.address ? (
        <MarketingMapCaption caption={state.address} testID={testID ? `${testID}-caption` : undefined} />
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({
  root: {
    marginTop: vs(20),
    marginBottom: vs(20),
    borderRadius: ms(12),
    overflow: 'hidden',
    height: vs(343),
  },
  mapFill: {
    ...StyleSheet.absoluteFillObject,
    height: vs(343),
  },
});
