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

/** Порядок секций на экране вложенных категорий (субкатегории → кнопки+лента → аккордеон → рекомендации). */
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
  subcategories: 'home-subcategories-block-subcategories',
  accordion: 'home-subcategories-block-accordion',
  featured: 'home-subcategories-block-featured',
  recommendations: 'home-subcategories-block-recommendations',
  reels: 'home-subcategories-block-reels',
  promoSlot: 'home-subcategories-block-promo-slot',
};

export function getVisibleHomeSubcategoriesBlockKinds(
  flags: HomeBlockVisibilityFlags = DEFAULT_HOME_BLOCK_VISIBILITY_FLAGS
): HomeBlockKind[] {
  return HOME_BLOCK_KINDS_SUBCATEGORIES.filter((kind) => isHomeBlockVisible(kind, flags));
}

