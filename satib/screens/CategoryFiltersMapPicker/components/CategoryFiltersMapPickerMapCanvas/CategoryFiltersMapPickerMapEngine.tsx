import React, { forwardRef, memo } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import MapView, { type MapPressEvent, type Region } from 'react-native-maps';
import YaMap from 'react-native-yamap';

export type CategoryFiltersMapPickerMapEngineRef = YaMap | MapView;

type YandexBranchProps = {
  mode: 'yandex';
  testID?: string;
  style: StyleProp<ViewStyle>;
  markerLat: number;
  markerLng: number;
  onYandexMapPress: (event: { nativeEvent: { lat: number; lon: number } }) => void;
  onMapIdle?: () => void;
  children: React.ReactNode;
};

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

export type CategoryFiltersMapPickerMapEngineProps = YandexBranchProps | RnmBranchProps;

/**
 * Свитч движка карты: Яндекс или react-native-maps.
 * Маркеры и прочее — через children (единая точка провайдера + ref для фокуса камеры).
 */
const CategoryFiltersMapPickerMapEngineInner = forwardRef<
  CategoryFiltersMapPickerMapEngineRef | null,
  CategoryFiltersMapPickerMapEngineProps
>(function CategoryFiltersMapPickerMapEngineInner(props, ref) {
  if (props.mode === 'yandex') {
    return (
      <YaMap
        ref={ref as React.Ref<YaMap>}
        testID={props.testID}
        style={props.style}
        initialRegion={{
          lat: props.markerLat,
          lon: props.markerLng,
          zoom: 14,
        }}
        onMapPress={props.onYandexMapPress}
        onCameraPositionChangeEnd={
          props.onMapIdle
            ? () => {
                props.onMapIdle?.();
              }
            : undefined
        }
      >
        {props.children}
      </YaMap>
    );
  }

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
