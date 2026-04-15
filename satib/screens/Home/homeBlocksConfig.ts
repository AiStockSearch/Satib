import { resolveVisibleBlockKinds } from '@/screens/_shared/blockVisibilityPolicy';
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
  return resolveVisibleBlockKinds(HOME_BLOCK_KINDS, flags, (kind, currentFlags) =>
    isHomeBlockVisible(kind, currentFlags)
  );
}

