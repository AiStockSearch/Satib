import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { ms, vs } from '@/utils/scale';

import { MARKETING_MAP_PIN_SVG } from './MarketingMapBlock.assets';
import { MarketingMapCaption } from './MarketingMapCaption';
import { MarketingMapPin } from './MarketingMapPin';

export type MarketingMapBlockProps = {
  caption: string;
  testID?: string;
};

export const MarketingMapBlock = memo(function MarketingMapBlock({
  caption,
  testID,
}: MarketingMapBlockProps) {
  return (
    <View style={styles.root} testID={testID}>
      <View style={styles.map} />
      <MarketingMapCaption caption={caption} testID={testID ? `${testID}-caption` : undefined} />
      <MarketingMapPin xml={MARKETING_MAP_PIN_SVG} />
    </View>
  );
});

const styles = StyleSheet.create({
  root: {
    marginTop: vs(20),
    marginBottom: vs(32),
    borderRadius: ms(8),
    overflow: 'hidden',
    backgroundColor: '#EEF5FF',
    height: vs(343),
  },
  map: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.1)',
    height: vs(343),
  },
});
