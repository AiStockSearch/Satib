import React, { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { MapPriceBubbleMarker } from '@/components/Molecules/MapPriceBubbleMarker';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

import { MARKETING_MAP_PIN_SVG } from './MarketingMapBlock.assets';
import { MarketingMapCaption } from './MarketingMapCaption';
import { MarketingMapPin } from './MarketingMapPin';

export type MarketingMapBlockProps = {
  caption: string;
  /** Текст в голубом пузырьке рядом с пином; иначе берётся из caption (до «•»). */
  markerLabel?: string;
  testID?: string;
};

export const MarketingMapBlock = memo(function MarketingMapBlock({
  caption,
  markerLabel: markerLabelProp,
  testID,
}: MarketingMapBlockProps) {
  const { colors } = useTheme<AppRestyleTheme>();
  const bubbleLabel = useMemo(() => {
    if (markerLabelProp != null && markerLabelProp.trim().length > 0) {
      return markerLabelProp.trim();
    }
    const trimmed = caption.trim();
    if (!trimmed) {
      return '—';
    }
    const chunk = trimmed.split('•')[0]?.trim();
    return chunk && chunk.length > 0 ? chunk : trimmed;
  }, [caption, markerLabelProp]);

  return (
    <View style={[styles.root, { backgroundColor: colors.marketingMapSurface }]} testID={testID}>
      <View style={[styles.map, { backgroundColor: colors.marketingMapOverlayTint }]} />
      <MarketingMapCaption caption={caption} testID={testID ? `${testID}-caption` : undefined} />
      <View style={styles.markersCluster} pointerEvents='none'>
        <MarketingMapPin layout='inline' xml={MARKETING_MAP_PIN_SVG} />
        <View style={styles.bubbleGap} />
        <MapPriceBubbleMarker label={bubbleLabel} widthDp={s(96)} testID={testID ? `${testID}-bubble` : undefined} />
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  root: {
    marginTop: vs(20),
    marginBottom: vs(32),
    borderRadius: ms(8),
    overflow: 'hidden',
    height: vs(343),
  },
  map: {
    ...StyleSheet.absoluteFillObject,
    height: vs(343),
  },
  markersCluster: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 2,
    elevation: 6,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: vs(36),
  },
  bubbleGap: {
    width: s(4),
  },
});
