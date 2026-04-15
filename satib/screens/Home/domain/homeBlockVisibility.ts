export type HomeBlockVisibilityFlags = {
  accordionEnabled: boolean;
  featuredEnabled: boolean;
  reelsEnabled: boolean;
  promoSlotEnabled: boolean;
};

export type HomeVisibilityBlockKind =
  | 'subcategories'
  | 'accordion'
  | 'featured'
  | 'recommendations'
  | 'reels'
  | 'promoSlot';

export const DEFAULT_HOME_BLOCK_VISIBILITY_FLAGS: HomeBlockVisibilityFlags = {
  accordionEnabled: false,
  featuredEnabled: false,
  reelsEnabled: false,
  promoSlotEnabled: false,
};

export function isHomeBlockVisible(kind: HomeVisibilityBlockKind, flags: HomeBlockVisibilityFlags): boolean {
  switch (kind) {
    case 'subcategories':
    case 'recommendations':
      return true;
    case 'accordion':
      return flags.accordionEnabled;
    case 'featured':
      return flags.featuredEnabled;
    case 'reels':
      return flags.reelsEnabled;
    case 'promoSlot':
      return flags.promoSlotEnabled;
    default:
      return false;
  }
}
