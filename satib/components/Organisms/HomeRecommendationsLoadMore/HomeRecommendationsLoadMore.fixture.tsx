import React from 'react';
import { Alert } from 'react-native';

import { HomeRecommendationsLoadMore } from './HomeRecommendationsLoadMore';

export default {
  Visible: () => (
    <HomeRecommendationsLoadMore
      visible
      onPress={() => Alert.alert('Load more pressed')}
    />
  ),
  Hidden: () => (
    <HomeRecommendationsLoadMore
      visible={false}
      onPress={() => Alert.alert('Hidden')}
    />
  ),
};
