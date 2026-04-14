export type HomeBlockVisibilityFlags = {
  reelsEnabled: boolean;
  promoSlotEnabled: boolean;
};

export const DEFAULT_HOME_BLOCK_VISIBILITY_FLAGS: HomeBlockVisibilityFlags = {
  reelsEnabled: false,
  promoSlotEnabled: false,
};

export function isHomeBlockVisible(kind: string, flags: HomeBlockVisibilityFlags): boolean {
  if (kind === 'reels') return flags.reelsEnabled;
  if (kind === 'promoSlot') return flags.promoSlotEnabled;
  return true;
}
