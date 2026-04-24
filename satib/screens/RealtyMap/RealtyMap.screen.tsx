import React, { memo, useMemo } from 'react';
import { Trans } from '@lingui/macro';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { MapListingCardOverlay } from '@/components/Organisms/MapListingCardOverlay';
import { MapControlsKit } from '@/components/Organisms/MapControlsKit';
import { Typography } from '@/components/Typography';
import { colors as colorsConstants } from '@/constants/Colors';
import { type RealtyMapController } from '@/screens/RealtyMap/RealtyMap.types';

import { RealtyMapAddressSearchModal } from './components/RealtyMapAddressSearchModal/RealtyMapAddressSearchModal';
import {
  RealtyMapCanvas,
  type RealtyMapCanvasHandle,
  type RealtyMapCanvasProps,
} from './components/RealtyMapCanvas/RealtyMapCanvas';
import { RealtyMapCrashBoundary } from './components/RealtyMapCrashBoundary/RealtyMapCrashBoundary';

type Region = {
  latitude: number;
  longitude: number;
  latitudeDelta: number;
  longitudeDelta: number;
};

type Props = {
  controller: RealtyMapController;
  CanvasComponent?: React.ComponentType<RealtyMapCanvasProps>;
  canvasRef?: React.RefObject<RealtyMapCanvasHandle | null>;
  initialRegion?: Region;
};

export const RealtyMapScreen = memo(function RealtyMapScreen({
  controller,
  CanvasComponent = RealtyMapCanvas,
  canvasRef,
  initialRegion,
}: Props) {
  const insets = useSafeAreaInsets();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        root: {
          flex: 1,
          backgroundColor: colorsConstants.mainColor.background,
        },
        map: {
          flex: 1,
        },
        loading: {
          ...StyleSheet.absoluteFillObject,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: colorsConstants.mainColor.background,
        },
      }),
    [],
  );

  return (
    <View style={styles.root}>
      <RealtyMapCrashBoundary>
        {CanvasComponent === RealtyMapCanvas ? (
          <RealtyMapCanvas
            ref={canvasRef}
            testID='realty-map-canvas'
            style={styles.map}
            initialRegion={initialRegion}
            onMapReady={controller.onMapReady}
            onMapPress={controller.onMapPress}
            onRegionChangeComplete={controller.onRegionChangeComplete}
            markers={controller.markerDataset}
            activeListingId={controller.selectedListingId}
            onActiveListingChange={controller.onActiveListingChange}
          />
        ) : (
          <CanvasComponent
            testID='realty-map-canvas'
            style={styles.map}
            initialRegion={initialRegion}
            onMapReady={controller.onMapReady}
            onMapPress={controller.onMapPress}
            onRegionChangeComplete={controller.onRegionChangeComplete}
            markers={controller.markerDataset}
            activeListingId={controller.selectedListingId}
            onActiveListingChange={controller.onActiveListingChange}
          />
        )}
      </RealtyMapCrashBoundary>
      <MapControlsKit
        onMyLocationPress={controller.onMyLocationPress ?? (() => undefined)}
        onZoomInPress={controller.onZoomInPress ?? (() => undefined)}
        onZoomOutPress={controller.onZoomOutPress ?? (() => undefined)}
        onOpenAddressSearchPress={controller.onOpenAddressSearch ?? (() => undefined)}
      />
      <RealtyMapAddressSearchModal
        visible={Boolean(controller.isAddressSearchVisible)}
        onClose={controller.onCloseAddressSearch ?? (() => undefined)}
        onSelectAddress={(address) => controller.onSelectAddress?.(address)}
      />
      {!controller.mapReady ? (
        <View testID='realty-map-loading' style={styles.loading}>
          <Typography weight='medium'>
            <Trans>Загрузка карты...</Trans>
          </Typography>
        </View>
      ) : null}
      <MapListingCardOverlay
        selectedListingId={controller.selectedListingId}
        selectedCard={controller.selectedCard}
        selectedPoint={controller.selectedPoint}
        markerCount={controller.markerDataset.length}
        isPointLoading={Boolean(controller.isPointLoading)}
        bottomInset={insets.bottom}
        onToggleFavorite={controller.onToggleFavorite}
      />
    </View>
  );
});
