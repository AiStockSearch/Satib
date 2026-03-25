import React, { memo, useMemo } from 'react';
import { Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { Typography } from '@/components/Typography';
import { s } from '@/utils/scale';

import {
  CLUSTER_BUBBLE_BASE_HEIGHT,
  CLUSTER_BUBBLE_BASE_WIDTH,
  mapClusterBubbleMarkerStyles as styles,
} from './MapClusterBubbleMarker.styles';
import type { MapClusterBubbleMarkerProps } from './MapClusterBubbleMarker.types';

const FILL_PATH =
  'M9 26.9655V10C9 7.23858 11.2386 5 14 5H145C147.761 5 150 7.23858 150 10V26.9655C150 29.7269 147.761 31.9655 145 31.9655H82.9901L79.5 39L76.0099 31.9655H14C11.2386 31.9655 9 29.7269 9 26.9655Z';

const STROKE_PATH =
  'M145 4.5C148.038 4.5 150.5 6.96243 150.5 10V26.9658C150.5 30.0032 148.037 32.4658 145 32.4658H83.3008L79.9482 39.2227L79.5 40.125L79.0518 39.2227L75.6992 32.4658H14C10.9625 32.4658 8.50016 30.0032 8.5 26.9658V10C8.5 6.96243 10.9624 4.5 14 4.5H145Z';

export const MapClusterBubbleMarker = memo(function MapClusterBubbleMarker({
  count,
  priceSummary,
  widthDp = s(152),
  testID,
}: MapClusterBubbleMarkerProps) {
  const height = useMemo(
    () => (widthDp * CLUSTER_BUBBLE_BASE_HEIGHT) / CLUSTER_BUBBLE_BASE_WIDTH,
    [widthDp]
  );

  const scale = widthDp / CLUSTER_BUBBLE_BASE_WIDTH;
  const badgeSize = 21 * scale;
  const topPad = 8 * scale;
  const leftPad = 12 * scale;
  const gapBetween = 6 * scale;

  const countStr = String(count > 99 ? 99 : count);

  return (
    <View style={styles.shadowWrap} testID={testID}>
      <View style={[styles.bubble, { width: widthDp, height }]}>
        <Svg
          width={widthDp}
          height={height}
          viewBox={`0 0 ${CLUSTER_BUBBLE_BASE_WIDTH} ${CLUSTER_BUBBLE_BASE_HEIGHT}`}
        >
          <Path d={FILL_PATH} fill='#4CB1F3' />
          <Path d={STROKE_PATH} fill='none' stroke='#FFFFFF' strokeWidth={1} />
        </Svg>
        <View
          style={[
            styles.overlayRow,
            {
              top: topPad,
              height: badgeSize,
              paddingLeft: leftPad,
              paddingRight: leftPad,
            },
          ]}
          pointerEvents='none'
        >
          <View
            style={[
              styles.badge,
              {
                width: badgeSize,
                height: badgeSize,
                borderRadius: 2 * scale,
              },
            ]}
          >
            <Text
              style={[
                styles.badgeCount,
                {
                  fontSize: Math.max(10, 12 * scale),
                },
              ]}
            >
              {countStr}
            </Text>
          </View>
          <Typography
            variant='caption'
            weight='semibold'
            numberOfLines={1}
            ellipsizeMode='tail'
            style={[
              styles.priceText,
              {
                flex: 1,
                marginLeft: gapBetween,
                fontSize: Math.max(10, 11 * scale),
              },
            ]}
          >
            {priceSummary}
          </Typography>
        </View>
      </View>
    </View>
  );
});
