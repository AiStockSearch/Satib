import { useTheme } from '@shopify/restyle';
import React, { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { mapPickerPickPointMarkerStyles as styles } from './MapPickerPickPointMarker.styles';
import type { MapPickerPickPointMarkerProps } from './MapPickerPickPointMarker.types';

/** Точка выбора / «моё место»: буква «Я» в стиле узнаваемой аббревиатуры навигации (не ценовой пузырёк). */
export const MapPickerPickPointMarker = memo(function MapPickerPickPointMarker({
  accessibilityHint,
  testID = 'category-map-picker-pick-marker',
}: MapPickerPickPointMarkerProps) {
  const { colors } = useTheme<AppRestyleTheme>();
  const themed = useMemo(
    () =>
      StyleSheet.create({
        disc: {
          backgroundColor: colors.mapPickerMarkerFill,
          borderColor: colors.mapPickerMarkerStroke,
        },
        glyph: {
          color: colors.mapPickerMarkerGlyph,
        },
        tail: {
          borderTopColor: colors.mapPickerMarkerFill,
        },
      }),
    [colors]
  );

  return (
    <View
      accessibilityRole='image'
      accessibilityLabel={accessibilityHint}
      testID={testID}
      style={styles.wrap}
    >
      <View style={[styles.disc, themed.disc]}>
        <Typography variant='body' weight='bold' style={[styles.glyph, themed.glyph]}>
          Я
        </Typography>
      </View>
      <View style={[styles.tail, themed.tail]} />
    </View>
  );
});
