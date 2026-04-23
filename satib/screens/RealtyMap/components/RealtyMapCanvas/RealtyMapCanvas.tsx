import React, { forwardRef, memo } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import MapView, { type Region } from 'react-native-maps';

import type { RealtyMapRegion } from '@/screens/RealtyMap/RealtyMap.types';

export type RealtyMapCanvasRef = MapView;

export type RealtyMapCanvasProps = {
  testID?: string;
  style?: StyleProp<ViewStyle>;
  onMapReady: () => void;
  onRegionChangeComplete: (region: RealtyMapRegion) => void;
};

const INITIAL_REGION: Region = {
  latitude: 41.2995,
  longitude: 69.2401,
  latitudeDelta: 0.08,
  longitudeDelta: 0.08,
};

const RealtyMapCanvasInner = forwardRef<RealtyMapCanvasRef | null, RealtyMapCanvasProps>(
  function RealtyMapCanvasInner({ style, testID, onMapReady, onRegionChangeComplete }, ref) {
    return (
      <MapView
        ref={ref}
        style={style}
        testID={testID}
        initialRegion={INITIAL_REGION}
        onMapReady={onMapReady}
        onRegionChangeComplete={onRegionChangeComplete}
      />
    );
  },
);

RealtyMapCanvasInner.displayName = 'RealtyMapCanvas';

export const RealtyMapCanvas = memo(RealtyMapCanvasInner);
