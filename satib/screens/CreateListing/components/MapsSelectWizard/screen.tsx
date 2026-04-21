import { useTheme } from '@shopify/restyle';
import React, { forwardRef, memo, useEffect, useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { MapShell } from '@/components/Molecules/MapShell';
import { uiLogInfo } from '@/core/logger';
import type { AppRestyleTheme } from '@/theme';
import { MAP_PICKER_DEFAULT_LAT, MAP_PICKER_DEFAULT_LNG } from '@/screens/CategoryFiltersMapPicker/CategoryFiltersMapPicker.constants';
import { MapPickerPickPointMarker } from '@/screens/CategoryFiltersMapPicker/components/MapPickerPickPointMarker';

import { createMapsSelectWizardStyles } from './styles';
import type { MapsSelectWizardMapProps } from './types';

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
    topOverlay,
  },
  ref,
) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createMapsSelectWizardStyles(theme.colors), [theme.colors]);

  const lat = markerLatitude ?? MAP_PICKER_DEFAULT_LAT;
  const lon = markerLongitude ?? MAP_PICKER_DEFAULT_LNG;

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

  useEffect(() => {
    uiLogInfo('create_listing_step1_map_shell_composed', {
      hasCoordinates: markerLatitude != null && markerLongitude != null,
    });
  }, [markerLatitude, markerLongitude]);

  return (
    <View ref={ref} style={styles.mapWrap} testID={`${mapTestID}-wrap`} collapsable={false}>
      <MapShell
        latitude={lat}
        longitude={lon}
        onPickCoordinate={onPickCoordinate}
        marker={<MapPickerPickPointMarker accessibilityHint={markerAccessibilityHint} testID='listing-wizard-step1-pick-marker' />}
        onMarkerPress={() => onPickCoordinate(lat, lon)}
        testID={mapTestID}
        topOverlay={topOverlay}
        rightControls={
          <Pressable
            accessibilityRole='button'
            accessibilityLabel={myLocationAccessibilityLabel}
            onPress={onMyLocationPress}
            style={[styles.myLocationBtn, mapChrome.btn]}
            testID={myLocationTestID}
          >
            <Text style={styles.myLocationGlyph}>Я</Text>
          </Pressable>
        }
      />
    </View>
  );
});

export const MapsSelectWizardMap = memo(MapsSelectWizardMapInner);

