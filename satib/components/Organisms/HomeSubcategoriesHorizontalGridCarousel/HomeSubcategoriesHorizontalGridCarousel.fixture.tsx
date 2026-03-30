import React from 'react';

import { HomeSubcategoriesHorizontalGridCarousel } from '.';

import type { HomeCategory } from '@/screens/Home/Home.types';
import type { ImageSourcePropType } from 'react-native';

const mk = (id: string, label: string, offerId: string): HomeCategory => ({
  id,
  label,
  offer: { id: offerId, title: `Offer ${offerId}`, subtitle: 's', priceText: '' },
});

const few: HomeCategory[] = [
  mk('c1', 'Кат 1', 'o1'),
  mk('c2', 'Кат 2', 'o2'),
  mk('c3', 'Кат 3', 'o3'),
];

const many: HomeCategory[] = Array.from({ length: 10 }, (_, i) => mk(`id-${i}`, `Label ${i}`, `off-${i}`));
const many150: HomeCategory[] = Array.from({ length: 150 }, (_, i) =>
  mk(`id-${i}`, i % 7 === 0 ? `Детский мир ${i}` : `Label ${i}`, `off-${i}`)
);

const layout = { testLayoutWidth: 390 as const };

type ApiCategoryNode = {
  id: string;
  slug?: string | null;
  title?: string | null;
  photo_url?: string | null;
  created_at?: string | null;
  children?: ApiCategoryNode[];
};

const apiTreeMock: ApiCategoryNode = {
  id: 'root',
  title: 'Root',
  children: [
    {
      id: 'electronics',
      slug: 'electronics',
      title: 'Электроника',
      photo_url: 'https://example.com/electronics.png',
      created_at: '2026-03-27T10:15:00Z',
    },
    {
      id: 'transport',
      slug: 'transport',
      title: 'Транспорт',
      photo_url: 'https://example.com/transport.png',
      created_at: '2026-03-27T10:20:00Z',
    },
    {
      id: 'services',
      slug: 'services',
      title: 'Услуги',
      photo_url: 'https://example.com/services.png',
      created_at: '2026-03-27T10:25:00Z',
    },
    {
      id: 'real-estate',
      slug: 'real-estate',
      title: 'Недвижимость',
      photo_url: 'https://example.com/real-estate.png',
      created_at: '2026-03-27T10:30:00Z',
    },
    {
      id: 'fashion',
      slug: 'fashion',
      title: 'Мода',
      photo_url: 'https://example.com/fashion.png',
      created_at: '2026-03-27T10:35:00Z',
    },
    {
      id: 'home-garden',
      slug: 'home-garden',
      title: 'Дом и сад',
      photo_url: 'https://example.com/home-garden.png',
      created_at: '2026-03-27T10:40:00Z',
    },
    {
      id: 'kids',
      slug: 'kids',
      title: 'Детский мир',
      photo_url: 'https://example.com/kids.png',
      created_at: '2026-03-27T10:45:00Z',
    },
  ],
};

function mapTreeChildrenToHomeCategories(root: ApiCategoryNode): HomeCategory[] {
  const children = Array.isArray(root.children) ? root.children : [];
  return children.map((node, idx) => {
    const label = (node.title ?? node.slug ?? '').trim() || `Категория ${idx + 1}`;
    const image: ImageSourcePropType | undefined = node.photo_url ? { uri: node.photo_url } : undefined;
    return {
      id: node.id,
      label,
      image,
      // Важно: created_at/date в компонент не идет — только id/label/image/offer.
      offer: {
        id: `offer-${node.id}`,
        title: label,
        subtitle: '',
        priceText: '',
      },
    };
  });
}

const fromApiTree: HomeCategory[] = mapTreeChildrenToHomeCategories(apiTreeMock);

export default {
  Default: () => (
    <HomeSubcategoriesHorizontalGridCarousel {...layout} categories={few} onPressCategory={() => undefined} />
  ),
  Many: () => (
    <HomeSubcategoriesHorizontalGridCarousel {...layout} categories={many} onPressCategory={() => undefined} />
  ),
  Many150: () => (
    <HomeSubcategoriesHorizontalGridCarousel {...layout} categories={many150} onPressCategory={() => undefined} />
  ),
  Empty: () => (
    <HomeSubcategoriesHorizontalGridCarousel {...layout} categories={[]} onPressCategory={() => undefined} />
  ),
  FromApiCategoriesTree: () => (
    <HomeSubcategoriesHorizontalGridCarousel
      {...layout}
      categories={fromApiTree}
      onPressCategory={() => undefined}
    />
  ),
};
