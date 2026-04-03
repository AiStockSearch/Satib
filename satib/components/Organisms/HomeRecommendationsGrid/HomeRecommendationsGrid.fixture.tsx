import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { HomeRecommendationsGrid } from './HomeRecommendationsGrid';

import type { HomeSectionItem } from '@/screens/Home/Home.types';
import { appRestyleThemeLight } from '@/theme/restyleTheme';

const L = appRestyleThemeLight.colors;

const items: HomeSectionItem[] = [
  { id: 'r1', title: 'Рекомендация 1', subtitle: 'Описание', priceText: '' },
  { id: 'r2', title: 'Рекомендация 2', subtitle: 'Текст', priceText: '', badge: 'Топ' },
];

type AdsFeedItemDto = {
  id: string;
  title: string;
  price: number;
  currency: string;
  previewUrl?: string;
  address?: string;
  addressRaw?: string;
  city_name?: string;
  region_name?: string;
  isUrgent?: boolean;
  isHighlighted?: boolean;
};

const adsFeedPayload: { data: AdsFeedItemDto[]; page: number; perPage: number; total: number } = {
  data: [
    {
      id: 'ads-101',
      title: 'Samsung S23 Ultra',
      price: 9800000,
      currency: 'UZS',
      previewUrl: 'https://cdn.example.com/bucket/s23.jpg',
      city_name: 'Tashkent',
      region_name: 'Tashkent',
      isHighlighted: true,
    },
    {
      id: 'ads-102',
      title: 'BMW X5 2020',
      price: 75000,
      currency: 'USD',
      previewUrl: 'https://cdn.example.com/bucket/bmw.jpg',
      addressRaw: 'Ташкент, Юнусабад',
      isUrgent: true,
    },
    {
      id: 'ads-103',
      title: 'Квартира 2 комнаты',
      price: 65000,
      currency: 'USD',
      previewUrl: 'https://cdn.example.com/bucket/flat.jpg',
      address: 'Tashkent, Chilonzor',
    },
  ],
  page: 1,
  perPage: 20,
  total: 100,
};

function mapAdsFeedToHomeItem(ad: AdsFeedItemDto): HomeSectionItem {
  const subtitle = ad.addressRaw || ad.address || ad.city_name || ad.region_name || '';
  const badge = ad.isUrgent ? 'Срочно' : ad.isHighlighted ? 'Топ' : undefined;
  return {
    id: ad.id,
    title: ad.title,
    subtitle,
    badge,
    priceText: String(ad.price),
    currencyCode: ad.currency,
    image: ad.previewUrl ? { uri: ad.previewUrl } : undefined,
  };
}

const adsItemsFromApi = adsFeedPayload.data.map(mapAdsFeedToHomeItem);

function AdsFeedInteractiveFixture() {
  const [selected, setSelected] = React.useState<HomeSectionItem | null>(null);
  return (
    <View style={styles.wrap}>
      <Text style={styles.caption}>
        {selected
          ? `selected: ${selected.id} | ${selected.title} | ${selected.priceText} ${selected.currencyCode ?? ''}`
          : 'selected: none'}
      </Text>
      <HomeRecommendationsGrid
        title='Рекомендации из ads feed'
        items={adsItemsFromApi}
        onPressItem={(item) => setSelected(item)}
      />
    </View>
  );
}

export default {
  Default: () => (
    <HomeRecommendationsGrid title='Вам может понравиться' items={items} onPressItem={() => undefined} />
  ),
  Empty: () => <HomeRecommendationsGrid title='Нет данных' items={[]} onPressItem={() => undefined} />,
  AdsFeedInteractive: () => <AdsFeedInteractiveFixture />,
};

const styles = StyleSheet.create({
  wrap: {
    gap: 8,
  },
  caption: {
    fontSize: 12,
    color: L.listingDetailsTextSecondary,
    paddingHorizontal: 8,
  },
});
