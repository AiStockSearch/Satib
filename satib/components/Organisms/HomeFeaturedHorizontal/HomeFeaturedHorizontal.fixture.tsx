import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { HomeFeaturedHorizontal } from './HomeFeaturedHorizontal';

import type { HomeSectionItem } from '@/screens/Home/Home.types';
import { appRestyleThemeLight } from '@/theme/restyleTheme';

const sampleItems: HomeSectionItem[] = [
  { id: 'f1', title: 'Избранное предложение 1', subtitle: 'Короткое описание', priceText: '' },
  { id: 'f2', title: 'Избранное предложение 2', subtitle: 'Ещё один оффер', badge: 'Хит', priceText: '' },
];

const manyItems: HomeSectionItem[] = Array.from({ length: 6 }, (_, i) => ({
  id: `feat-${i}`,
  title: `Карточка ${i + 1}`,
  subtitle: 'Подзаголовок',
  priceText: '',
}));

type RecommendedAdDto = {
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

const recommendedApiPayload: { data: RecommendedAdDto[]; page: number; perPage: number; total: number } = {
  data: [
    {
      id: '0e2de844-40d7-4e3f-a476-009187b5a7f8',
      title: 'iPhone 13 Pro',
      price: 1200,
      currency: 'UZS',
      previewUrl: 'https://cdn.example.com/bucket/key.jpg',
      address: 'Uzbekistan, Tashkent, ...',
      addressRaw: 'сырой адрес из формы',
      city_name: 'Chilonzor',
      region_name: 'Tashkent',
      isUrgent: false,
      isHighlighted: true,
    },
    {
      id: 'ad-2',
      title: 'MacBook Air M2',
      price: 15900000,
      currency: 'UZS',
      previewUrl: 'https://cdn.example.com/bucket/key-2.jpg',
      city_name: 'Yunusabad',
      region_name: 'Tashkent',
      isUrgent: true,
    },
  ],
  page: 1,
  perPage: 20,
  total: 100,
};

function mapRecommendedToHomeItem(ad: RecommendedAdDto): HomeSectionItem {
  const subtitle = ad.addressRaw || ad.address || ad.city_name || ad.region_name || '';
  const badge = ad.isUrgent ? 'Срочноe' : ad.isHighlighted ? 'Топ' : undefined;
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

const recommendedItemsFromApi = recommendedApiPayload.data.map(mapRecommendedToHomeItem);

function RecommendedFromApiInteractiveFixture() {
  const [selected, setSelected] = React.useState<HomeSectionItem | null>(null);
  return (
    <View style={styles.wrap}>
      <Text style={styles.caption}>
        {selected
          ? `selected: ${selected.id} | ${selected.title} | ${selected.priceText} ${selected.currencyCode ?? ''}`
          : 'selected: none'}
      </Text>
      <HomeFeaturedHorizontal
        items={recommendedItemsFromApi}
        onPressItem={(item) => {
          setSelected(item);
        }}
      />
    </View>
  );
}

export default {
  Default: () => <HomeFeaturedHorizontal items={sampleItems} onPressItem={() => undefined} />,
  ManyItems: () => <HomeFeaturedHorizontal items={manyItems} onPressItem={() => undefined} />,
  Empty: () => <HomeFeaturedHorizontal items={[]} onPressItem={() => undefined} />,
  RecommendedFromApiInteractive: () => <RecommendedFromApiInteractiveFixture />,
};

const styles = StyleSheet.create({
  wrap: {
    gap: 8,
  },
  caption: {
    fontSize: 12,
    color: appRestyleThemeLight.colors.foregroundSubdued,
    paddingHorizontal: 8,
  },
});
