/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { View } from 'react-native';

import { RoundedThumbnail } from './RoundedThumbnail';
import { MARKETING_FEATURES_BG } from '@/constants/favorites';


export default {
  Card88: () => (
    <RoundedThumbnail
      source={MARKETING_FEATURES_BG}
      width={88}
      height={88}
      borderRadius={12}
      testID='cosmos-rounded-thumbnail'
    />
  ),
  SquareLarge: () => (
    <RoundedThumbnail source={MARKETING_FEATURES_BG} width={120} height={120} borderRadius={16} testID='cosmos-rounded-lg' />
  ),
  Circle: () => (
    <RoundedThumbnail source={MARKETING_FEATURES_BG} width={64} height={64} borderRadius={32} testID='cosmos-rounded-circle' />
  ),
  WideBanner: () => (
    <RoundedThumbnail source={MARKETING_FEATURES_BG} width={200} height={100} borderRadius={8} testID='cosmos-rounded-banner' />
  ),
  WithOverlay: () => (
    <RoundedThumbnail source={MARKETING_FEATURES_BG} width={100} height={100} borderRadius={12} testID='cosmos-rounded-overlay'>
      <View style={{ flex: 1, backgroundColor: 'hsla(0, 0%, 0%, 0.25)' }} />
    </RoundedThumbnail>
  ),
};
