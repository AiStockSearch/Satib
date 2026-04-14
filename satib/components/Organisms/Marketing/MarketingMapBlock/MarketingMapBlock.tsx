import { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import MapView, { Marker as RnmMarker, Coordinates } from 'react-native-maps';

import { MapPriceBubbleMarker } from '@/components/Molecules/MapPriceBubbleMarker';
import { MAP_PRICE_BUBBLE_MARKER_ANCHOR } from '@/components/Molecules/MapPriceBubbleMarker/MapPriceBubbleMarker.styles';
import { ms, s, vs } from '@/utils/scale';

import { useRef, useState } from 'react';
import { MarketingMapCaption } from './MarketingMapCaption';

export type MarketingMapBlockProps = {
  latitude?: number;
  longitude?: number;
  testID?: string;
};

const InitialCoords = [
  {
    latitude: 55.744551,
    longitude: 37.633571,
    address: '105082, г. Москва, Спартаковская площадь, д. 16/15, стр. 6'
  }, {
    latitude: 55.776527,
    longitude: 37.679403,
    address: '115035, г. Москва, Овчинниковская набережная, д. 18/1, стр. 2'
  }
] as Coordinates & { address: string }[]

export class MapRef {
  static animateToRegion(mapRef: React.RefObject<MapView | null>, { latitude, longitude }: Coordinates) {
    if (!mapRef.current) return;
    mapRef.current.animateToRegion({
      latitudeDelta: 0.005,
      longitudeDelta: 0.005,
      latitude,
      longitude,
    }, 220);
  }
  static fitToCoordinates(mapRef: React.RefObject<MapView | null>, coordinates: Coordinates[]) {
    if (!mapRef.current) return;
    mapRef.current.fitToCoordinates(coordinates, {
      edgePadding: {
        top: vs(100),
        bottom: vs(100),
        left: vs(100),
        right: vs(100),
      }
    });
  }
}


export const MarketingMapBlock = memo(function MarketingMapBlock({
  testID,
}: MarketingMapBlockProps) {
  const mapRef = useRef<MapView | null>(null);
  const [state, setState] = useState<Coordinates & { address: string } | undefined>(undefined);

  const onMapReady = () => {
    if (!mapRef.current) return;
    MapRef.fitToCoordinates(mapRef, InitialCoords.map((item: Coordinates & { address: string }) => ({latitude: item.latitude, longitude: item.longitude})));
  };

  return (
    <View style={[styles.root]} testID={testID}>
      <MapView
        ref={mapRef}
        testID={testID ? `${testID}-rnm-map` : undefined}
        style={styles.mapFill}
        onMapReady={onMapReady}
        // scrollEnabled={false}
        rotateEnabled={false}
        pitchEnabled={false}
        toolbarEnabled={false}
      >
        {InitialCoords.map((item: Coordinates & { address: string }) => (
          <RnmMarker
            key={[item.latitude, item.longitude].join('-')}
            coordinate={item}
            onPress={() => {
              if (state?.address === item.address) return;
              MapRef.animateToRegion(mapRef, {latitude: item.latitude, longitude: item.longitude});
              setState({
                ...item,
                address: item.address.split(',').slice(1, 6).join(',')
              })
            }}
            anchor={MAP_PRICE_BUBBLE_MARKER_ANCHOR}
            tracksViewChanges={false}
          >
            <View pointerEvents='none' collapsable={false}>
              <MapPriceBubbleMarker
                label={item.address.split(',').slice(2, 3).join(',')}
                widthDp={s(96)}
                testID={testID ? `${testID}-rnm-bubble` : undefined}
              />
            </View>
          </RnmMarker>
        ))}
      </MapView>
      {state?.address && <MarketingMapCaption caption={state?.address} testID={testID ? `${testID}-caption` : undefined} />}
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
