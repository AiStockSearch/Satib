import type { ListingPromotionToneKey } from './types';

type BuildListingPromotionToneInput = {
  promotedNow: boolean;
  paidStatusCodes?: unknown;
};

type ListingPromotionToneDisplay = {
  toneKey: ListingPromotionToneKey;
  promotedNow: boolean;
};

function collectPromotionCodes(codes: unknown): Set<string> {
  if (!Array.isArray(codes)) {
    return new Set();
  }

  return new Set(
    codes
      .map((code) => (typeof code === 'string' ? code.trim().toLowerCase() : ''))
      .filter(Boolean)
  );
}

export function buildListingPromotionTone(
  input: BuildListingPromotionToneInput
): ListingPromotionToneDisplay {
  if (input.promotedNow) {
    return { toneKey: 'active', promotedNow: true };
  }

  const normalizedCodes = collectPromotionCodes(input.paidStatusCodes);
  if (normalizedCodes.has('urgent') || normalizedCodes.has('top')) {
    return { toneKey: 'caution', promotedNow: false };
  }

  return { toneKey: 'neutral', promotedNow: false };
}
