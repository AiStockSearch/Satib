import type {
  ListingPriceDisplay,
  ListingPriceKind,
  ListingPriceToneColorToken,
  ListingPriceToneKey,
} from './types';

export function buildListingPriceTone(input: Pick<ListingPriceDisplay, 'kind' | 'isHighlighted'>): ListingPriceToneKey {
  if (input.isHighlighted) return 'highlight';
  if (input.kind === 'free') return 'free';
  if (input.kind === 'exchange') return 'exchange';
  if (input.kind === 'negotiable') return 'negotiable';
  return 'default';
}

export function buildListingPriceModeLabel(kind: ListingPriceKind): string | null {
  if (kind === 'free') return 'Бесплатно';
  if (kind === 'exchange') return 'Обмен';
  if (kind === 'negotiable') return 'Договорная';
  return null;
}

export function buildListingPriceToneColorToken(toneKey: ListingPriceToneKey): ListingPriceToneColorToken {
  if (toneKey === 'highlight') return 'promotionStatusCaution';
  if (toneKey === 'free') return 'figmaSystemSuccess';
  if (toneKey === 'exchange') return 'advertisementHeaderTitle';
  if (toneKey === 'negotiable') return 'foregroundSubdued';
  return 'foregroundRegular';
}

