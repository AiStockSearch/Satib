import React from 'react';
import { View } from 'react-native';

import { MapClusterBubbleMarker } from './MapClusterBubbleMarker';

export default {
  Small: () => (
    <View style={{ padding: 16 }}>
      <MapClusterBubbleMarker count={3} priceSummary='от 120 000 сум' testID='cosmos-cluster-marker' />
    </View>
  ),
  BigCount: () => (
    <View style={{ padding: 16 }}>
      <MapClusterBubbleMarker count={142} priceSummary='от 9 999 999 сум' testID='cosmos-cluster-marker' />
    </View>
  ),
};

