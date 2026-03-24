/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { PanResponder } from 'react-native';
import { PriceRangeSlider } from './PriceRangeSlider';

const noopResponder = PanResponder.create({
  onStartShouldSetPanResponder: () => false,
});

const common = {
  onTrackLayout: () => undefined,
  minThumbResponder: noopResponder,
  maxThumbResponder: noopResponder,
};

export default {
  MidRange: () => <PriceRangeSlider {...common} minPercent={20} maxPercent={70} />,
  FullTrack: () => <PriceRangeSlider {...common} minPercent={0} maxPercent={100} />,
  LowBand: () => <PriceRangeSlider {...common} minPercent={0} maxPercent={25} />,
  HighBand: () => <PriceRangeSlider {...common} minPercent={75} maxPercent={100} />,
  NarrowWindow: () => <PriceRangeSlider {...common} minPercent={45} maxPercent={55} />,
};
