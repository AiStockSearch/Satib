import React, { memo, useMemo } from 'react';
import { Trans } from '@lingui/macro';
import { StyleSheet, View } from 'react-native';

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
};

export const RealtyMapScreen = memo(function RealtyMapScreen({ controller, CanvasComponent = RealtyMapCanvas }: Props) {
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
        <CanvasComponent
          testID='realty-map-canvas'
          style={styles.map}
          onMapReady={controller.onMapReady}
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
    </View>
  );
});
