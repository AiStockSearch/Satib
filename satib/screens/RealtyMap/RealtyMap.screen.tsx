import React, { memo, useMemo } from 'react';
import { Trans } from '@lingui/macro';
import { StyleSheet, View } from 'react-native';
import type { Region } from 'react-native-maps';

import { Typography } from '@/components/Typography';
import { colors as colorsConstants } from '@/constants/Colors';
import { type RealtyMapController } from '@/screens/RealtyMap/RealtyMap.types';

import { RealtyMapAddressSearchModal } from './components/RealtyMapAddressSearchModal/RealtyMapAddressSearchModal';
import { RealtyMapCanvas, type RealtyMapCanvasProps } from './components/RealtyMapCanvas/RealtyMapCanvas';
import { RealtyMapControls } from './components/RealtyMapControls/RealtyMapControls';
import { RealtyMapCrashBoundary } from './components/RealtyMapCrashBoundary/RealtyMapCrashBoundary';

type Props = {
  controller: RealtyMapController;
  CanvasComponent?: React.ComponentType<RealtyMapCanvasProps>;
  mapRef?: React.RefObject<any>;
  initialRegion?: Region;
};

export const RealtyMapScreen = memo(function RealtyMapScreen({
  controller,
  CanvasComponent = RealtyMapCanvas,
  mapRef,
  initialRegion,
}: Props) {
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
        pointCard: {
          position: 'absolute',
          left: 16,
          right: 16,
          bottom: 24,
          borderRadius: 12,
          padding: 12,
          backgroundColor: colorsConstants.mainColor.background,
        },
      }),
    [],
  );

  return (
    <View style={styles.root}>
      <RealtyMapCrashBoundary>
        <CanvasComponent
          mapRef={mapRef}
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
      </RealtyMapCrashBoundary>
      <RealtyMapControls
        onMyLocationPress={controller.onMyLocationPress ?? (() => undefined)}
        onZoomIn={controller.onZoomInPress ?? (() => undefined)}
        onZoomOut={controller.onZoomOutPress ?? (() => undefined)}
        onOpenAddressSearch={controller.onOpenAddressSearch ?? (() => undefined)}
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
      {controller.selectedListingId ? (
        <View testID='realty-map-point-card' style={styles.pointCard}>
          <Typography weight='medium'>{controller.selectedPoint?.title ?? 'Объявление'}</Typography>
          <Typography>
            {controller.selectedPoint?.priceLabel ??
              controller.selectedPoint?.price?.toString() ??
              'Цена уточняется'}
          </Typography>
          {controller.isPointLoading ? (
            <Typography>
              <Trans>Загрузка...</Trans>
            </Typography>
          ) : null}
        </View>
      ) : null}
    </View>
  );
});
