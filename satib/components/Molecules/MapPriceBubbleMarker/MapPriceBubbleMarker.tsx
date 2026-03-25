import React, { memo, useMemo } from 'react';
import { View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { Typography } from '@/components/Typography';
import { s } from '@/utils/scale';

import {
  BUBBLE_BASE_HEIGHT,
  BUBBLE_BASE_WIDTH,
  mapPriceBubbleMarkerStyles as styles,
} from './MapPriceBubbleMarker.styles';
import type { MapPriceBubbleMarkerProps } from './MapPriceBubbleMarker.types';

const FILL_PATH =
  'M9 26.9655V10C9 7.23858 11.2386 5 14 5H123C125.761 5 128 7.23858 128 10V26.9655C128 29.7269 125.761 31.9655 123 31.9655H71.4455L68.5 39L65.5545 31.9655H14C11.2386 31.9655 9 29.7269 9 26.9655Z';

const STROKE_PATH =
  'M123 4.5C126.038 4.5 128.5 6.96243 128.5 10V26.9658C128.5 30.0032 126.037 32.4658 123 32.4658H71.7783L68.9609 39.1934L68.5 40.2949L68.0391 39.1934L65.2217 32.4658H14C10.9625 32.4658 8.50016 30.0032 8.5 26.9658V10C8.5 6.96243 10.9624 4.5 14 4.5H123Z';

export const MapPriceBubbleMarker = memo(function MapPriceBubbleMarker({
  label,
  widthDp = s(110),
  testID,
}: MapPriceBubbleMarkerProps) {
  const height = useMemo(
    () => (widthDp * BUBBLE_BASE_HEIGHT) / BUBBLE_BASE_WIDTH,
    [widthDp]
  );

  const labelWrapStyle = useMemo(
    () => [
      styles.labelWrapBase,
      {
        top: height * 0.1,
        bottom: height * 0.34,
        paddingHorizontal: s(8),
      },
    ],
    [height]
  );

  return (
    <View style={styles.shadowWrap} testID={testID}>
      <View style={[styles.bubble, { width: widthDp, height }]}>
        <Svg width={widthDp} height={height} viewBox={`0 0 ${BUBBLE_BASE_WIDTH} ${BUBBLE_BASE_HEIGHT}`}>
          <Path d={FILL_PATH} fill='#4CB1F3' />
          <Path d={STROKE_PATH} fill='none' stroke='#FFFFFF' strokeWidth={1} />
        </Svg>
        <View style={labelWrapStyle} pointerEvents='none'>
          <Typography
            variant='caption'
            weight='semibold'
            style={styles.label}
            numberOfLines={1}
            ellipsizeMode='tail'
          >
            {label}
          </Typography>
        </View>
      </View>
    </View>
  );
});
