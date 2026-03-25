import React from 'react';
import { View } from 'react-native';

import { MapPriceBubbleMarker } from './MapPriceBubbleMarker';

export default {
  Default: () => (
    <View style={{ padding: 16 }}>
      <MapPriceBubbleMarker label='120 000 сум' testID='cosmos-price-marker' />
    </View>
  ),
  LongLabel: () => (
    <View style={{ padding: 16 }}>
      <MapPriceBubbleMarker label='12 000 000 000 сум' testID='cosmos-price-marker' />
    </View>
  ),
};

