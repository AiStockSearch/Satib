import React from 'react';
import { Alert, View } from 'react-native';

import { HomeOfferCardGrid } from '../HomeOfferCardGrid';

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
    <View style={{width:'100%',flexDirection:'row'}}>
      <HomeOfferCardGrid
        item={{
          ...baseItem,
          id: 'home-offer-grid-single',
          image: { uri: 'https://picsum.photos/seed/home-offer-grid-single/640/420' },
        }}
        onPress={() => Alert.alert('Card press')}
        testID='home-offer-grid-single'
      />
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
    <View style={{width:'100%',flexDirection:'row'}}>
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
  PromotionUrgent: () => (
    <View style={{width:'100%',flexDirection:'row'}}>
      <HomeOfferCardGrid
        item={{
          ...baseItem,
          id: 'home-offer-grid-promo-urgent',
          badge: 'Срочно',
          promotionCodes: ['URGENT'],
          image: { uri: 'https://picsum.photos/seed/home-offer-grid-promo-urgent/640/420' },
        }}
        onPress={() => Alert.alert('Card press')}
        testID='home-offer-grid-promo-urgent'
      />
       <HomeOfferCardGrid
        item={{
          ...baseItem,
          id: 'home-offer-grid-promo-urgent',
          badge: 'Срочно',
          promotionCodes: ['URGENT'],
          image: { uri: 'https://picsum.photos/seed/home-offer-grid-promo-urgent/640/420' },
        }}
        onPress={() => Alert.alert('Card press')}
        testID='home-offer-grid-promo-urgent'
      />
    </View>
  ),
  PromotionPrice: () => (
    <View style={{width:'100%',flexDirection:'row'}}>
      <HomeOfferCardGrid
        item={{
          ...baseItem,
          id: 'home-offer-grid-promo-price',
          promotionCodes: ['PRICE_HIGHLIGHT'],
          image: { uri: 'https://picsum.photos/seed/home-offer-grid-promo-price/640/420' },
        }}
        onPress={() => Alert.alert('Card press')}
        testID='home-offer-grid-promo-price'
      />
       <HomeOfferCardGrid
        item={{
          ...baseItem,
          id: 'home-offer-grid-promo-price',
          promotionCodes: ['PRICE_HIGHLIGHT'],
          image: { uri: 'https://picsum.photos/seed/home-offer-grid-promo-price/640/420' },
        }}
        onPress={() => Alert.alert('Card press')}
        testID='home-offer-grid-promo-price'
      />
    </View>
  ),
  PromotionColor: () => (
    <View style={{width:'100%',flexDirection:'row'}}>
      <HomeOfferCardGrid
        item={{
          ...baseItem,
          id: 'home-offer-grid-promo-color',
          promotionCodes: ['AD_HIGHLIGHT'],
          image: { uri: 'https://picsum.photos/seed/home-offer-grid-promo-color/640/420' },
        }}
        onPress={() => Alert.alert('Card press')}
        testID='home-offer-grid-promo-color'
      />
      <HomeOfferCardGrid
        item={{
          ...baseItem,
          id: 'home-offer-grid-promo-color',
          promotionCodes: ['AD_HIGHLIGHT'],
          image: { uri: 'https://picsum.photos/seed/home-offer-grid-promo-color/640/420' },
        }}
        onPress={() => Alert.alert('Card press')}
        testID='home-offer-grid-promo-color'
      />
    </View>
  ),
  PromotionCombo: () => (
    <View style={{width:'100%',flexDirection:'row'}}>
      <HomeOfferCardGrid
        item={{
          ...baseItem,
          id: 'home-offer-grid-promo-combo',
          badge: 'Срочно',
          promotionCodes: ['URGENT', 'PRICE_HIGHLIGHT', 'AD_HIGHLIGHT'],
          image: { uri: 'https://picsum.photos/seed/home-offer-grid-promo-combo/640/420' },
        }}
        onPress={() => Alert.alert('Card press')}
        testID='home-offer-grid-promo-combo'
      />
          <HomeOfferCardGrid
        item={{
          ...baseItem,
          id: 'home-offer-grid-promo-combo',
          badge: 'Срочно',
          promotionCodes: ['URGENT', 'PRICE_HIGHLIGHT', 'AD_HIGHLIGHT'],
          image: { uri: 'https://picsum.photos/seed/home-offer-grid-promo-combo/640/420' },
        }}
        onPress={() => Alert.alert('Card press')}
        testID='home-offer-grid-promo-combo'
      />
    </View>
  ),
};

