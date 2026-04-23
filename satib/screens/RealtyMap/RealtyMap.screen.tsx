import React, { memo, useMemo } from 'react';
import { Trans } from '@lingui/macro';
import { StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { colors as colorsConstants } from '@/constants/Colors';
import { type RealtyMapController } from '@/screens/RealtyMap/RealtyMap.types';

import { RealtyMapCanvas, type RealtyMapCanvasProps } from './components/RealtyMapCanvas/RealtyMapCanvas';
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
        />
      </RealtyMapCrashBoundary>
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
