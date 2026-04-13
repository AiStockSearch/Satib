import React, { forwardRef, memo } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import MapView, { type MapPressEvent, type Region } from 'react-native-maps';
export type CategoryFiltersMapPickerMapEngineRef = MapView;

type RnmBranchProps = {
  mode: 'react-native-maps';
  testID?: string;
  style: StyleProp<ViewStyle>;
  markerLat: number;
  markerLng: number;
  provider: React.ComponentProps<typeof MapView>['provider'];
  onMapPress: (event: MapPressEvent) => void;
  onMapIdle?: () => void;
  children: React.ReactNode;
};

export type CategoryFiltersMapPickerMapEngineProps = RnmBranchProps;

/**
 * Свитч движка карты: Яндекс или react-native-maps.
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
      ref={ref as React.Ref<MapView>}
      testID={props.testID}
      style={props.style}
      provider={props.provider}
      initialRegion={{
        latitude: props.markerLat,
        longitude: props.markerLng,
        latitudeDelta: 0.02,
        longitudeDelta: 0.02,
      }}
      onPress={props.onMapPress}
      onRegionChangeComplete={props.onMapIdle ? onRegionChangeComplete : undefined}
    >
      {props.children}
    </MapView>
  );
});

CategoryFiltersMapPickerMapEngineInner.displayName = 'CategoryFiltersMapPickerMapEngine';

export const CategoryFiltersMapPickerMapEngine = memo(CategoryFiltersMapPickerMapEngineInner);
