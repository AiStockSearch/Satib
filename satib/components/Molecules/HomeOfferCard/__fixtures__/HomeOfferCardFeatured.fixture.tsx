import React from 'react';
import { Alert, View } from 'react-native';

import { HomeOfferCardFeatured } from '../HomeOfferCardFeatured';

import type { HomeSectionItem } from '@/screens/Home/Home.types';

const featuredItem: HomeSectionItem = {
  id: 'home-offer-featured-base',
  title: 'Выгодное место для вашей рекламы',
  subtitle: 'Разместите предложение и получите отклики',
  priceText: '0',
  badge: 'Для бизнеса',
  image: { uri: 'https://picsum.photos/seed/home-offer-featured/1440/900' },
};

export default {
  Default: () => (
    <View>
      <HomeOfferCardFeatured
        item={featuredItem}
        onPress={() => Alert.alert('CTA press')}
        testID='home-offer-featured-default'
        chipLabel='Для бизнеса'
        ctaLabel='Подать заявку'
      />
    </View>
  ),
};

