import type { ListingPriceDisplay, ListingPriceToneKey } from './types';

export function buildListingPriceTone(input: Pick<ListingPriceDisplay, 'kind' | 'isHighlighted'>): ListingPriceToneKey {
  if (input.isHighlighted) return 'highlight';
  if (input.kind === 'free') return 'free';
  if (input.kind === 'exchange') return 'exchange';
  if (input.kind === 'negotiable') return 'negotiable';
  return 'default';
}

