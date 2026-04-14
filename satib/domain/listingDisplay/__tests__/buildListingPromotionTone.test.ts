import { buildListingPromotionTone } from '@/domain/listingDisplay';

describe('buildListingPromotionTone', () => {
  it('returns active for promoted ads', () => {
    const output = buildListingPromotionTone({
      promotedNow: true,
      paidStatusCodes: [],
    });

    expect(output).toEqual({ toneKey: 'active', promotedNow: true });
  });

  it.each([
    [['urgent'], 'caution'],
    [['top'], 'caution'],
    [[' TOP ', ''], 'caution'],
    [['featured'], 'neutral'],
    [[], 'neutral'],
  ] as const)(
    'returns %s tone for non-promoted item with codes %o',
    (paidStatusCodes, expectedToneKey) => {
      const output = buildListingPromotionTone({
        promotedNow: false,
        paidStatusCodes: [...paidStatusCodes],
      });

      expect(output).toEqual({ toneKey: expectedToneKey, promotedNow: false });
    }
  );

  it('prioritizes promotedNow over paid status codes', () => {
    const output = buildListingPromotionTone({
      promotedNow: true,
      paidStatusCodes: ['urgent', 'top'],
    });

    expect(output).toEqual({ toneKey: 'active', promotedNow: true });
  });

  it.each([undefined, null, 'urgent', 123, { urgent: true }] as const)(
    'handles invalid runtime paidStatusCodes input safely: %o',
    (paidStatusCodes) => {
      const output = buildListingPromotionTone({
        promotedNow: false,
        paidStatusCodes,
      });

      expect(output).toEqual({ toneKey: 'neutral', promotedNow: false });
    }
  );

  it('normalizes mixed-case codes and deduplicates before tone decision', () => {
    const output = buildListingPromotionTone({
      promotedNow: false,
      paidStatusCodes: [' UrGeNt ', 'urgent', 'TOP', 'top', ''],
    });

    expect(output).toEqual({ toneKey: 'caution', promotedNow: false });
  });
});
