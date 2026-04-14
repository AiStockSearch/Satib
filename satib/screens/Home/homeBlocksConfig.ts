import {
  DEFAULT_HOME_BLOCK_VISIBILITY_FLAGS,
  isHomeBlockVisible,
  type HomeBlockVisibilityFlags,
} from '@/screens/Home/domain/homeBlockVisibility';

export const HOME_BLOCK_KINDS = [
  'subcategories',
  'accordion',
  'featured',
  'recommendations',
  'reels',
  'promoSlot',
] as const;
export const HOME_BLOCK_KINDS_SUBCATEGORIES = [
  'subcategories',
  'featured',
  'accordion',
  'recommendations',
  'reels',
  'promoSlot',
] as const;

export type HomeBlockKind = (typeof HOME_BLOCK_KINDS)[number];

export const HOME_BLOCK_IDS: Record<HomeBlockKind, string> = {
  subcategories: 'home-block-subcategories',
  featured: 'home-block-featured',
  accordion: 'home-block-accordion',
  recommendations: 'home-block-recommendations',
  reels: 'home-block-reels',
  promoSlot: 'home-block-promo-slot',
};

export function getVisibleHomeBlockKinds(
  flags: HomeBlockVisibilityFlags = DEFAULT_HOME_BLOCK_VISIBILITY_FLAGS
): HomeBlockKind[] {
  return HOME_BLOCK_KINDS.filter((kind: HomeBlockKind) => isHomeBlockVisible(kind, flags));
}

