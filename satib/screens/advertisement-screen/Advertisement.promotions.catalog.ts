import type { PromoteAdServiceCodeDto } from '@/api/ads';

export type PromotionId = 'top' | 'price' | 'color' | 'urgent' | 'reels' | 'autorenew';

type PromotionCatalogItem = {
  id: PromotionId;
  title: string;
  iconName: string;
  price: number;
  serviceCode: PromoteAdServiceCodeDto | null;
  durationDays: number | null;
  isAvailable: boolean;
  unavailableReason?: string;
  dangerOutline?: boolean;
};

export const PROMOTION_CATALOG: Record<PromotionId, PromotionCatalogItem> = {
  top: {
    id: 'top',
    title: 'Поднятие в топ',
    iconName: 'chart.bar.fill',
    price: 3000,
    serviceCode: 'TOP',
    durationDays: 30,
    isAvailable: true,
  },
  price: {
    id: 'price',
    title: 'Выделение цены',
    iconName: 'tag.fill',
    price: 10000,
    serviceCode: 'PRICE_HIGHLIGHT',
    durationDays: 1,
    isAvailable: true,
  },
  color: {
    id: 'color',
    title: 'Выделение цветом',
    iconName: 'pencil.and.outline',
    price: 50000,
    serviceCode: 'AD_HIGHLIGHT',
    durationDays: 3,
    isAvailable: true,
  },
  urgent: {
    id: 'urgent',
    title: 'Срочное',
    iconName: 'bolt.fill',
    price: 15000,
    serviceCode: 'URGENT',
    durationDays: 30,
    isAvailable: true,
  },
  reels: {
    id: 'reels',
    title: 'Reels',
    iconName: 'play.rectangle.fill',
    price: 7000,
    serviceCode: null,
    durationDays: null,
    isAvailable: false,
    unavailableReason: 'Нет подтвержденного backend-мэппинга для Reels.',
    dangerOutline: true,
  },
  autorenew: {
    id: 'autorenew',
    title: 'Автопродление',
    iconName: 'arrow.triangle.2.circlepath',
    price: 12000,
    serviceCode: 'AUTO_RENEW',
    durationDays: 30,
    isAvailable: true,
  },
};

export const PROMOTION_IDS: PromotionId[] = ['top', 'price', 'color', 'urgent', 'reels', 'autorenew'];

