import React, { forwardRef, memo } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import { Yamap, type YamapRef } from 'react-native-yamap-plus';

type MapPressEvent = {
  nativeEvent: {
    coordinate?: { latitude: number; longitude: number };
    point?: { lat: number; lon: number };
  };
};

type Region = {
  latitude: number;
  longitude: number;
  latitudeDelta: number;
  longitudeDelta: number;
};

const MapView = Yamap as unknown as React.ComponentType<any>;
export type CategoryFiltersMapPickerMapEngineRef = YamapRef;

type RnmBranchProps = {
  mode: 'react-native-yamap-plus';
  testID?: string;
  style: StyleProp<ViewStyle>;
  markerLat: number;
  markerLng: number;
  onMapPress: (event: MapPressEvent) => void;
  onMapIdle?: () => void;
  children: React.ReactNode;
};

export type CategoryFiltersMapPickerMapEngineProps = RnmBranchProps;

/**
 * Обертка движка карты на `react-native-yamap-plus`.
 * Маркеры и прочее — через children (единая точка провайдера + ref для фокуса камеры).
 */
const CategoryFiltersMapPickerMapEngineInner = forwardRef<
  CategoryFiltersMapPickerMapEngineRef | null,
  CategoryFiltersMapPickerMapEngineProps
>(function CategoryFiltersMapPickerMapEngineInner(props, ref) {
  const onRegionChangeComplete = (_region: Region) => {
    props.onMapIdle?.();
  };

  return (
    <MapView
      ref={ref as React.Ref<YamapRef>}
      testID={props.testID}
      style={props.style}
      initialRegion={{
        lat: props.markerLat,
        lon: props.markerLng,
        zoom: 14,
      }}
      onMapPress={props.onMapPress}
      onRegionChangeComplete={props.onMapIdle ? onRegionChangeComplete : undefined}
    >
      {props.children}
    </MapView>
  );
});

CategoryFiltersMapPickerMapEngineInner.displayName = 'CategoryFiltersMapPickerMapEngine';

export const CategoryFiltersMapPickerMapEngine = memo(CategoryFiltersMapPickerMapEngineInner);
