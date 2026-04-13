import { isPromotionStepReadyForNext, type PromotionDraft } from '../promotionDraft';

const emptyServices = {
  top: false,
  priceHighlight: false,
  colorHighlight: false,
  urgent: false,
  reels: false,
  autoRenew: false,
} as const;

describe('isPromotionStepReadyForNext', () => {
  it('returns false when no service selected (all services false)', () => {
    const draft: PromotionDraft = {
      services: { ...emptyServices },
      top: { enabled: false },
      previewChannel: 'mobile',
    };
    expect(isPromotionStepReadyForNext(draft)).toBe(false);
  });

  it('returns false when top enabled but days missing', () => {
    const draft: PromotionDraft = {
      services: { ...emptyServices, priceHighlight: true },
      top: { enabled: true },
      previewChannel: 'mobile',
    };
    expect(isPromotionStepReadyForNext(draft)).toBe(false);
  });

  it('returns true when top enabled and days 7', () => {
    const draft: PromotionDraft = {
      services: { ...emptyServices, priceHighlight: true },
      top: { enabled: true, days: 7 },
      previewChannel: 'mobile',
    };
    expect(isPromotionStepReadyForNext(draft)).toBe(true);
  });

  it('returns true when top false and priceHighlight true', () => {
    const draft: PromotionDraft = {
      services: { ...emptyServices, priceHighlight: true },
      top: { enabled: false },
      previewChannel: 'mobile',
    };
    expect(isPromotionStepReadyForNext(draft)).toBe(true);
  });
});
