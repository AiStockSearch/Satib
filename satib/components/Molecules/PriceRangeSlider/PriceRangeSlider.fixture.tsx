/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { PanResponder } from 'react-native';
import { PriceRangeSlider } from './PriceRangeSlider';

const noopResponder = PanResponder.create({
  onStartShouldSetPanResponder: () => false,
});

export default {
  MidRange: () => (
    <PriceRangeSlider
      minPercent={20}
      maxPercent={70}
      onTrackLayout={() => undefined}
      minThumbResponder={noopResponder}
      maxThumbResponder={noopResponder}
    />
  ),
  FullTrack: () => (
    <PriceRangeSlider
      minPercent={0}
      maxPercent={100}
      onTrackLayout={() => undefined}
      minThumbResponder={noopResponder}
      maxThumbResponder={noopResponder}
    />
  ),
};
