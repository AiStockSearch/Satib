import { HOME_BLOCK_KINDS } from '@/screens/Home/homeBlocksConfig';

export type HomeBlockKind = (typeof HOME_BLOCK_KINDS)[number];

export const HOME_BLOCK_IDS: Record<HomeBlockKind, string> = {
  subcategories: 'home-subcategories-block-subcategories',
  accordion: 'home-subcategories-block-accordion',
  featured: 'home-subcategories-block-featured',
  recommendations: 'home-subcategories-block-recommendations',
  reels: 'home-subcategories-block-reels',
  promoSlot: 'home-subcategories-block-promo-slot',
};
