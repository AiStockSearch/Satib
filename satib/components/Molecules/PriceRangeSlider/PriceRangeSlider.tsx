import React, { memo, useMemo } from 'react';
import { useTheme } from '@shopify/restyle';
import type { PanResponderInstance } from 'react-native';
import { StyleSheet, View } from 'react-native';

import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';

type PriceRangeSliderProps = {
  minPercent: number;
  maxPercent: number;
  onTrackLayout: (width: number) => void;
  minThumbResponder: PanResponderInstance;
  maxThumbResponder: PanResponderInstance;
};

export const PriceRangeSlider = memo(function PriceRangeSlider({
  minPercent,
  maxPercent,
  onTrackLayout,
  minThumbResponder,
  maxThumbResponder,
}: PriceRangeSliderProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createStyles(theme.colors), [theme.colors]);
  const min = Math.max(Math.min(minPercent, 100), 0);
  const max = Math.max(Math.min(maxPercent, 100), min);

  return (
    <View
      style={styles.track}
      onLayout={(event) => {
        onTrackLayout(event.nativeEvent.layout.width);
      }}
    >
      <View style={styles.trackBase} />
      <View
        style={[
          styles.trackSelected,
          {
            left: `${min}%`,
            width: `${Math.max(max - min, 0)}%`,
          },
        ]}
      />
      <View
        testID='category-filters-price-thumb-min'
        style={[styles.thumb, { left: `${min}%` }]}
        {...minThumbResponder.panHandlers}
      />
      <View
        testID='category-filters-price-thumb-max'
        style={[styles.thumb, { left: `${max}%` }]}
        {...maxThumbResponder.panHandlers}
      />
    </View>
  );
});

function createStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    track: {
      marginTop: s(4),
      height: vs(18),
      justifyContent: 'center',
    },
    trackBase: {
      height: vs(2),
      borderRadius: s(999),
      backgroundColor: colors.categoryFilterPriceTrackBase,
    },
    trackSelected: {
      position: 'absolute',
      top: '50%',
      marginTop: -vs(1),
      height: vs(2),
      borderRadius: s(999),
      backgroundColor: colors.categoryFilterPriceTrackActive,
    },
    thumb: {
      position: 'absolute',
      top: '50%',
      marginTop: -s(8),
      marginLeft: -s(8),
      width: s(16),
      height: s(16),
      borderRadius: s(999),
      backgroundColor: colors.categoryFilterPriceThumbFill,
      borderWidth: s(1),
      borderColor: colors.categoryFilterPriceThumbBorder,
    },
  });
}
