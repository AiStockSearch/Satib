import React, { memo, useMemo } from 'react';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { useTheme } from '@shopify/restyle';
import { Pressable, StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';

type Props = {
  onMyLocationPress: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onOpenAddressSearch: () => void;
};

export const RealtyMapControls = memo(function RealtyMapControls({
  onMyLocationPress,
  onZoomIn,
  onZoomOut,
  onOpenAddressSearch,
}: Props) {
  const { i18n } = useLingui();
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        root: {
          position: 'absolute',
          right: 16,
          top: 24,
          gap: 8,
        },
        row: {
          flexDirection: 'row',
          gap: 8,
        },
        button: {
          minWidth: 44,
          minHeight: 44,
          borderRadius: 12,
          alignItems: 'center',
          justifyContent: 'center',
          paddingHorizontal: 12,
          paddingVertical: 10,
          backgroundColor: theme.colors.mapPickerChromeSurfaceStrong,
        },
      }),
    [theme],
  );

  return (
    <View style={styles.root}>
      <Pressable testID='realty-map-control-address-search' style={styles.button} onPress={onOpenAddressSearch}>
        <Typography>{i18n._(t`Поиск по адресу`)}</Typography>
      </Pressable>
      <View style={styles.row}>
        <Pressable testID='realty-map-control-my-location' style={styles.button} onPress={onMyLocationPress}>
          <Typography>{i18n._(t`Моя геолокация`)}</Typography>
        </Pressable>
        <Pressable testID='realty-map-control-zoom-in' style={styles.button} onPress={onZoomIn}>
          <Typography>{i18n._(t`Zoom in`)}</Typography>
        </Pressable>
        <Pressable testID='realty-map-control-zoom-out' style={styles.button} onPress={onZoomOut}>
          <Typography>{i18n._(t`Zoom out`)}</Typography>
        </Pressable>
      </View>
    </View>
  );
});
