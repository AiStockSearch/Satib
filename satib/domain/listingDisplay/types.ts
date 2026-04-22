export type ListingPriceKind = 'fixed' | 'negotiable' | 'free' | 'exchange' | 'missing';

export type ListingPromotionToneKey = 'neutral' | 'active' | 'caution' | 'success';

export type ListingPriceBadge = 'urgent' | 'top';

export type ListingPriceDisplay = {
  kind: ListingPriceKind;
  text: string;
  isHighlighted: boolean;
  badges: ListingPriceBadge[];
};

export type ListingPriceToneKey = 'default' | 'highlight' | 'free' | 'exchange' | 'negotiable';

export type ListingPriceToneColorToken =
  | 'foregroundRegular'
  | 'promotionStatusCaution'
  | 'figmaSystemSuccess'
  | 'advertisementHeaderTitle'
  | 'foregroundSubdued';

export type ListingAddressPart = 'address' | 'addressRaw' | 'locationLine' | 'cityRegion' | 'fallback';

export type ListingAddressDisplay = {
  text: string;
  isFallback: boolean;
  partsUsed: ListingAddressPart[];
};
