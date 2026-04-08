import { useTheme } from '@shopify/restyle';
import React, { forwardRef, memo, useEffect, useMemo, useRef } from 'react';
import type { NativeSyntheticEvent } from 'react-native';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import MapView, { Marker as RnmMarker, PROVIDER_GOOGLE, type MapPressEvent } from 'react-native-maps';
import YaMap, { Marker as YaMarker, type Point } from 'react-native-yamap';

import type { AppRestyleTheme } from '@/theme';
import { MAP_PICKER_DEFAULT_LAT, MAP_PICKER_DEFAULT_LNG } from '@/screens/CategoryFiltersMapPicker/CategoryFiltersMapPicker.constants';
import { MapPickerPickPointMarker, MAP_PICKER_PICK_POINT_ANCHOR } from '@/screens/CategoryFiltersMapPicker/components/MapPickerPickPointMarker';
import { resolveUseYandexMap } from '@/screens/CategoryFiltersMapPicker/utils/mapPickerEnginePolicy';

import { createMapsSelectWizardStyles } from './styles';
import type { MapsSelectWizardMapProps } from './types';

let mapsSelectWizardYandexMapInitialized = false;

const MapsSelectWizardMapInner = forwardRef<View, MapsSelectWizardMapProps>(function MapsSelectWizardMap(
  {
    markerLatitude,
    markerLongitude,
    onPickCoordinate,
    onMyLocationPress,
    markerAccessibilityHint,
    mapTestID = 'listing-wizard-step1-map',
    myLocationTestID = 'listing-wizard-step1-my-location',
    myLocationAccessibilityLabel,
  },
  ref,
) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createMapsSelectWizardStyles(theme.colors), [theme.colors]);
  const yandexApiKey = process.env.EXPO_PUBLIC_YANDEX_MAPKIT_API_KEY ?? '';
  const useYandexMap = resolveUseYandexMap({
    source: 'yandex',
    yandexApiKeyTrimmed: yandexApiKey,
  });
  const yandexMapRef = useRef<YaMap | null>(null);
  const rnmMapRef = useRef<MapView | null>(null);

  const lat = markerLatitude ?? MAP_PICKER_DEFAULT_LAT;
  const lon = markerLongitude ?? MAP_PICKER_DEFAULT_LNG;
  const syncTokenRef = useRef(0);

  useEffect(() => {
    if (!useYandexMap || mapsSelectWizardYandexMapInitialized) return;
    mapsSelectWizardYandexMapInitialized = true;
    void YaMap.init(yandexApiKey.trim());
  }, [useYandexMap, yandexApiKey]);

  useEffect(() => {
    if (markerLatitude == null || markerLongitude == null) return;
    syncTokenRef.current += 1;
    const token = syncTokenRef.current;
    const t = requestAnimationFrame(() => {
      if (token !== syncTokenRef.current) return;
      const inst = useYandexMap ? yandexMapRef.current : rnmMapRef.current;
      if (!inst) return;
      if (useYandexMap) {
        (inst as YaMap).setCenter({ lat: markerLatitude, lon: markerLongitude }, 14);
      } else {
        void (inst as MapView).animateToRegion(
          {
            latitude: markerLatitude,
            longitude: markerLongitude,
            latitudeDelta: 0.02,
            longitudeDelta: 0.02,
          },
          280,
        );
      }
    });
    return () => cancelAnimationFrame(t);
  }, [markerLatitude, markerLongitude, useYandexMap]);

  const onYandexPress = (e: NativeSyntheticEvent<Point>) => {
    onPickCoordinate(e.nativeEvent.lat, e.nativeEvent.lon);
  };

  const onRnmPress = (e: MapPressEvent) => {
    onPickCoordinate(e.nativeEvent.coordinate.latitude, e.nativeEvent.coordinate.longitude);
  };

  const mapViewProvider = Platform.OS === 'android' ? PROVIDER_GOOGLE : undefined;

  const mapChrome = useMemo(
    () =>
      StyleSheet.create({
        btn: {
          backgroundColor: theme.colors.mapPickerChromeSurfaceStrong,
          borderColor: theme.colors.mapPickerChromeBorder,
        },
      }),
    [theme.colors.mapPickerChromeBorder, theme.colors.mapPickerChromeSurfaceStrong],
  );

  return (
    <View ref={ref} style={styles.mapWrap} testID={mapTestID} collapsable={false}>
      {useYandexMap ? (
        <YaMap
          ref={(r) => {
            yandexMapRef.current = r;
          }}
          testID={`${mapTestID}-yamap`}
          style={styles.map}
          initialRegion={{ lat, lon, zoom: 14 }}
          onMapPress={onYandexPress}
        >
          <YaMarker point={{ lat, lon }} anchor={MAP_PICKER_PICK_POINT_ANCHOR}>
            <Pressable
              accessibilityRole='button'
              accessibilityLabel={markerAccessibilityHint}
              onPress={() => onPickCoordinate(lat, lon)}
              testID='listing-wizard-step1-pick-marker-press'
            >
              <MapPickerPickPointMarker accessibilityHint={markerAccessibilityHint} testID='listing-wizard-step1-pick-marker' />
            </Pressable>
          </YaMarker>
        </YaMap>
      ) : (
        <MapView
          ref={(r) => {
            rnmMapRef.current = r;
          }}
          provider={mapViewProvider}
          testID={`${mapTestID}-rnm`}
          style={styles.map}
          initialRegion={{
            latitude: lat,
            longitude: lon,
            latitudeDelta: 0.02,
            longitudeDelta: 0.02,
          }}
          onPress={onRnmPress}
        >
          <RnmMarker
            coordinate={{ latitude: lat, longitude: lon }}
            testID='listing-wizard-step1-pick-marker-rnm'
            onPress={() => onPickCoordinate(lat, lon)}
          >
            <Pressable
              accessibilityRole='button'
              accessibilityLabel={markerAccessibilityHint}
              onPress={() => onPickCoordinate(lat, lon)}
              testID='listing-wizard-step1-pick-marker-press'
            >
              <MapPickerPickPointMarker accessibilityHint={markerAccessibilityHint} testID='listing-wizard-step1-pick-marker' />
            </Pressable>
          </RnmMarker>
        </MapView>
      )}

      <Pressable
        accessibilityRole='button'
        accessibilityLabel={myLocationAccessibilityLabel}
        onPress={onMyLocationPress}
        style={[styles.myLocationBtn, mapChrome.btn]}
        testID={myLocationTestID}
      >
        <Text style={styles.myLocationGlyph}>Я</Text>
      </Pressable>
    </View>
  );
});

export const MapsSelectWizardMap = memo(MapsSelectWizardMapInner);

