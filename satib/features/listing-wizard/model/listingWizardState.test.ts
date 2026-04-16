import {
  clampStepIndex,
  createInitialListingWizardDraft,
  defaultListingWizardCurrencyForMarket,
  LISTING_WIZARD_STEP_COUNT,
} from './listingWizardState';

describe('listingWizardState', () => {
  it('clampStepIndex clamps below 0 to 0 and above max to last step', () => {
    expect(clampStepIndex(-1)).toBe(0);
    expect(clampStepIndex(-999)).toBe(0);
    expect(clampStepIndex(0)).toBe(0);
    expect(clampStepIndex(3)).toBe(3);
    const last = LISTING_WIZARD_STEP_COUNT - 1;
    expect(clampStepIndex(6)).toBe(6);
    expect(clampStepIndex(last)).toBe(last);
    expect(clampStepIndex(100)).toBe(last);
  });

  it('uses market-aware default currency for initial draft', () => {
    expect(defaultListingWizardCurrencyForMarket('uz')).toBe('UZS');
    expect(defaultListingWizardCurrencyForMarket('kz')).toBe('KZT');
    expect(defaultListingWizardCurrencyForMarket('tj')).toBe('TJS');
    expect(defaultListingWizardCurrencyForMarket('unknown')).toBe('UZS');
    expect(createInitialListingWizardDraft('kz').priceCurrency).toBe('KZT');
  });
});
