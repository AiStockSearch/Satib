import type { ImageSourcePropType } from 'react-native';

import type { PromoteAdServiceCodeDto } from '@/api/ads';
import type { AdLocationSnapshotDto } from '@/api/ads/ads.types';

export type HomeSectionItem = {
  id: string;
  /** Уникальный ключ строки списка при дублях `id` (пагинация, статические моки). Навигация использует `id`. */
  listRowKey?: string;
  title: string;
  /** Пустая строка / отсутствие — строка цены не показывается (фикстуры Cosmos могут опускать поле). */
  priceText?: string;
  /**
   * Тип цены для UI-логики (как отображать/подсвечивать цену). Опционально для backward compatibility.
   */
  priceKind?: 'fixed' | 'negotiable' | 'exchange' | 'free';
  currencyCode?: string;
  subtitle: string;
  badge?: string;
  /**
   * Активные коды продвижений объявления (backend `paidStatus[].code`).
   * Нужны для UI-вариативности карточек: срочно / выделение цены / выделение цветом / поднятие в топ / автопродление.
   */
  promotionCodes?: PromoteAdServiceCodeDto[];
  image?: ImageSourcePropType | ImageSourcePropType[];
  images?: ImageSourcePropType[];
  addressText?: string;
  promotionToneKey?: 'active' | 'caution' | 'neutral' | 'success';
  locationSnapshot?: AdLocationSnapshotDto;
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
