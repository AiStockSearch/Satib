import type { PromotionDraft } from '../promotionDraft';
import { buildAppliedCalculatorModel } from '../paidServicesAppliedCalculator';

const baseDraft: PromotionDraft = {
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
};

describe('buildAppliedCalculatorModel', () => {
  it('first row is ads count from packages', () => {
    const m = buildAppliedCalculatorModel({
      adsCount: 7,
      boostsCount: 7,
      draft: baseDraft,
    });
    expect(m.rows[0]).toMatchObject({ kind: 'number', field: 'adsCount', value: 7 });
  });

  it('includes boosts row when boostsCount > 0', () => {
    const m = buildAppliedCalculatorModel({ adsCount: 1, boostsCount: 5, draft: baseDraft });
    expect(m.rows.some((r) => r.kind === 'number' && r.field === 'boostsCount')).toBe(true);
  });

  it('totalV1 sums enabled service mocks and top first-day price when top on', () => {
    const draft: PromotionDraft = {
      ...baseDraft,
      services: { ...baseDraft.services, top: true, reels: true },
      top: { enabled: true, days: 20 },
    };
    const m = buildAppliedCalculatorModel({ adsCount: 2, boostsCount: 2, draft });
    // 300 (top 20d first day per PAID_SERVICES_TOP_DAY_OPTIONS) + 7000 (reels mock) = 7300
    expect(m.perDaySom).toBe(300 + 7000);
    expect(m.totalSomV1).toBe(m.perDaySom);
  });
});
