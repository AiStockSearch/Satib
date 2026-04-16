import { initialListingWizardDraft } from '@/features/listing-wizard';
import { createPricePolicy } from '@/screens/CreateListing/domain';

describe('PricePolicy', () => {
  it('returns free mode when price empty and no flags', () => {
    const policy = createPricePolicy();
    const draft = {
      ...initialListingWizardDraft,
      priceAmount: '',
      options: { ...initialListingWizardDraft.options },
    };

    expect(policy.resolvePriceMode(draft).mode).toBe('free');
  });

  it('uses market default currency when draft currency missing', () => {
    const policy = createPricePolicy();
    const draft = {
      ...initialListingWizardDraft,
      priceAmount: '100',
      priceCurrency: undefined as any,
    };

    expect(policy.resolveCurrency({ draft, market: 'tj' as any }).currency).toBe('TJS');
  });

  it('falls back to market default when draft currency is invalid', () => {
    const policy = createPricePolicy();
    const draft = {
      ...initialListingWizardDraft,
      priceAmount: '1200',
      priceCurrency: 'INVALID_CURRENCY' as any,
    };

    expect(policy.resolveCurrency({ draft, market: 'kz' as any })).toEqual({
      currency: 'KZT',
      source: 'marketDefault',
    });
  });
});
