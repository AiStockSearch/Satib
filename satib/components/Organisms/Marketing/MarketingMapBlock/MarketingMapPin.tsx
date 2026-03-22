import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { SvgXml } from 'react-native-svg';

import { ms, s, vs } from '@/utils/scale';

export type MarketingMapPinProps = {
  xml: string;
};

export const MarketingMapPin = memo(function MarketingMapPin({ xml }: MarketingMapPinProps) {
  return (
    <View style={styles.pin}>
      <SvgXml xml={xml} width={s(30)} height={s(30)} style={styles.svg} />
    </View>
  );
});

const styles = StyleSheet.create({
  pin: {
    position: 'absolute',
    width: s(20),
    height: s(20),
    left: '50%',
    top: '50%',
    transform: [{ translateX: s(-10) }, { translateY: vs(-10) }],
  },
  svg: {
    width: s(30),
    height: s(30),
  },
});
