import React from 'react';
import { Alert, View } from 'react-native';

import { HomeOfferCardGrid } from './HomeOfferCardGrid';

import type { HomeSectionItem } from '@/screens/Home/Home.types';

const baseItem: HomeSectionItem = {
  id: 'home-offer-grid-base',
  title: '3-комнатная квартира, 75 м²',
  subtitle: 'Ташкент, Алмазарский р-н',
  priceText: '278 878',
  currencyCode: 'сум',
};

export default {
  SingleImage: () => (
    <View style={{ width: 220 }}>
      <HomeOfferCardGrid
        item={{
          ...baseItem,
          id: 'home-offer-grid-single',
          image: { uri: 'https://picsum.photos/seed/home-offer-grid-single/640/420' },
        }}
        onPress={() => Alert.alert('Card press')}
        testID='home-offer-grid-single'
      />
    </View>
  ),
  ImageCarousel: () => (
    <View style={{ width: 220 }}>
      <HomeOfferCardGrid
        item={{
          ...baseItem,
          id: 'home-offer-grid-carousel',
          image: [
            { uri: 'https://picsum.photos/seed/home-offer-grid-1/640/420' },
            { uri: 'https://picsum.photos/seed/home-offer-grid-2/640/420' },
            { uri: 'https://picsum.photos/seed/home-offer-grid-3/640/420' },
          ],
        }}
        onPress={() => Alert.alert('Card press')}
        testID='home-offer-grid-carousel'
      />
    </View>
  ),
};
