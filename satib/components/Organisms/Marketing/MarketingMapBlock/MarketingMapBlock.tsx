import { memo, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import MapView, { Marker as RnmMarker } from 'react-native-maps';

import { MapPriceBubbleMarker } from '@/components/Molecules/MapPriceBubbleMarker';
import { MAP_PRICE_BUBBLE_MARKER_ANCHOR } from '@/components/Molecules/MapPriceBubbleMarker/MapPriceBubbleMarker.styles';
import { animateReactNativeMapToCoordinate, fitReactNativeMapToCoordinates } from '@/utils/reactNativeMapViewRef';
import { ms, s, vs } from '@/utils/scale';

import { MarketingMapCaption } from './MarketingMapCaption';
import {
  MARKETING_MAP_OFFICE_MARKERS,
  MARKETING_MAP_PREVIEW_ANIMATE_REGION,
  MARKETING_MAP_PREVIEW_FIT_EDGE_PADDING_DP,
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
  const mapRef = useRef<MapView | null>(null);
  const [state, setState] = useState<MarketingMapOfficeMarker | undefined>(undefined);

  const onMapReady = () => {
    const pad = vs(MARKETING_MAP_PREVIEW_FIT_EDGE_PADDING_DP);
    fitReactNativeMapToCoordinates(
      mapRef,
      MARKETING_MAP_OFFICE_MARKERS.map(({ latitude, longitude }) => ({ latitude, longitude })),
      { edgePadding: { top: pad, bottom: pad, left: pad, right: pad } },
    );
  };

  return (
    <View style={[styles.root]} testID={testID}>
      <MapView
        ref={mapRef}
        testID={testID ? `${testID}-rnm-map` : undefined}
        style={styles.mapFill}
        onMapReady={onMapReady}
        rotateEnabled={false}
        pitchEnabled={false}
        toolbarEnabled={false}
      >
        {MARKETING_MAP_OFFICE_MARKERS.map((item) => (
          <RnmMarker
            key={[item.latitude, item.longitude].join('-')}
            coordinate={item}
            onPress={() => {
              if (state?.latitude === item.latitude && state?.longitude === item.longitude) return;
              animateReactNativeMapToCoordinate(
                mapRef,
                { latitude: item.latitude, longitude: item.longitude },
                MARKETING_MAP_PREVIEW_ANIMATE_REGION,
              );
              setState({
                ...item,
                address: item.address.split(',').slice(1, 6).join(','),
              });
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
