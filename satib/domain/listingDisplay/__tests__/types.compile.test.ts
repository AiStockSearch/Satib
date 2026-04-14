import type {
  ListingAddressDisplay,
  ListingPriceDisplay,
  ListingPriceKind,
  ListingPromotionToneKey,
} from '@/domain/listingDisplay';

describe('listingDisplay type exports', () => {
  it('exposes core display types', () => {
    const priceKind: ListingPriceKind = 'fixed';
    const tone: ListingPromotionToneKey = 'neutral';
    const price: ListingPriceDisplay = {
      kind: priceKind,
      text: '1 сум',
      isHighlighted: false,
      badges: [],
    };
    const address: ListingAddressDisplay = {
      text: 'Tashkent',
      isFallback: false,
      partsUsed: ['addressRaw'],
    };

    expect(tone).toBe('neutral');
    expect(price.text).toBe('1 сум');
    expect(address.text).toBe('Tashkent');
  });
});
