import { buildPromotionTariffsForApi } from '../buildPromotionTariffsForApi';
import type { PromotionDraft } from '../promotionDraft';

function baseDraft(over: Partial<PromotionDraft> = {}): PromotionDraft {
  return {
    services: {
      top: false,
      priceHighlight: false,
      colorHighlight: false,
      urgent: false,
      reels: false,
      autoRenew: false,
    },
    top: { enabled: false },
    previewChannel: 'mobile',
    ...over,
  };
}

describe('buildPromotionTariffsForApi', () => {
  it('maps TOP from draft.top.days when enabled', () => {
    const draft = baseDraft({
      services: { ...baseDraft().services, top: true },
      top: { enabled: true, days: 5 },
    });
    expect(buildPromotionTariffsForApi(draft)).toEqual([{ code: 'TOP', durationDays: 5 }]);
  });

  it('includes fixed-duration services from catalog when toggled', () => {
    const draft = baseDraft({
      services: {
        ...baseDraft().services,
        top: true,
        priceHighlight: true,
        urgent: true,
      },
      top: { enabled: true, days: 3 },
    });
    const out = buildPromotionTariffsForApi(draft);
    expect(out).toContainEqual({ code: 'TOP', durationDays: 3 });
    expect(out).toContainEqual({ code: 'PRICE_HIGHLIGHT', durationDays: 1 });
    expect(out).toContainEqual({ code: 'URGENT', durationDays: 30 });
  });

  it('returns empty when TOP selected in flags but days missing', () => {
    const draft = baseDraft({
      services: { ...baseDraft().services, top: true },
      top: { enabled: true },
    });
    expect(buildPromotionTariffsForApi(draft)).toEqual([]);
  });
});
