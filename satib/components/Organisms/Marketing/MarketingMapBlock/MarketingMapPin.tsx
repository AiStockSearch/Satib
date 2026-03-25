import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { SvgXml } from 'react-native-svg';

import { ms, s, vs } from '@/utils/scale';

export type MarketingMapPinLayout = 'mapCenter' | 'inline';

export type MarketingMapPinProps = {
  xml: string;
  /** mapCenter — как раньше (центр карты); inline — в ряду рядом с пузырьком. */
  layout?: MarketingMapPinLayout;
};

export const MarketingMapPin = memo(function MarketingMapPin({
  xml,
  layout = 'mapCenter',
}: MarketingMapPinProps) {
  const wrapperStyle = layout === 'inline' ? styles.pinInline : styles.pinMapCenter;
  return (
    <View style={wrapperStyle}>
      <SvgXml xml={xml} width={s(30)} height={s(30)} style={styles.svg} />
    </View>
  );
});

const styles = StyleSheet.create({
  pinMapCenter: {
    position: 'absolute',
    width: s(20),
    height: s(20),
    left: '50%',
    top: '50%',
    transform: [{ translateX: s(-10) }, { translateY: vs(-10) }],
  },
  pinInline: {
    justifyContent: 'center',
    alignItems: 'center',
    width: s(36),
    height: s(36),
  },
  svg: {
    width: s(30),
    height: s(30),
  },
});
