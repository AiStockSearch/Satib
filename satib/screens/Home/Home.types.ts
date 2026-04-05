import type { ImageSourcePropType } from 'react-native';

import type { BlocksStatusMap } from '@/components/Organisms/ResilientBlockShell';

import type { HomeBlockKind } from './homeBlocksConfig';

/** Per-block loading/error/empty flags for Home section list (no import from `Home.screen`). */
export type HomeBlocksStatusMap = BlocksStatusMap<HomeBlockKind>;

export type HomeSectionItem = {
  id: string;
  /** Уникальный ключ строки списка при дублях `id` (пагинация, статические моки). Навигация использует `id`. */
  listRowKey?: string;
  title: string;
  /** Пустая строка / отсутствие — строка цены не показывается (фикстуры Cosmos могут опускать поле). */
  priceText?: string;
  currencyCode?: string;
  subtitle: string;
  badge?: string;
  image?: ImageSourcePropType | ImageSourcePropType[];
};

export function homeSectionRowKey(item: HomeSectionItem): string {
  return item.listRowKey ?? item.id;
}

export type HomeCategory = {
  id: string;
  label: string;
  image?: ImageSourcePropType;
  /** Фон плитки категории (макет Figma); иначе хэш по `id`. */
  tileBackgroundColor?: string;
  offer: HomeSectionItem;
};



export type HomeViewModel = {
  title: string;
  subtitle: string;
  categories: HomeCategory[];
  accordionTitle: string;
  accordionItems: HomeSectionItem[];
  featuredTitle: string;
  featuredItems: HomeSectionItem[];
  recommendationsTitle: string;
  recommendationsItems: HomeSectionItem[];
};
