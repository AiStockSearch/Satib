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

  it('omits boosts row when boostsCount is 0', () => {
    const m = buildAppliedCalculatorModel({ adsCount: 4, boostsCount: 0, draft: baseDraft });
    expect(m.rows.every((r) => !(r.kind === 'number' && r.field === 'boostsCount'))).toBe(true);
  });

  it('only top: perDay is first-day price for chosen days', () => {
    const draft: PromotionDraft = {
      ...baseDraft,
      services: { ...baseDraft.services, top: true },
      top: { enabled: true, days: 7 },
    };
    const m = buildAppliedCalculatorModel({ adsCount: 1, boostsCount: 0, draft });
    expect(m.perDaySom).toBe(500);
    expect(m.rows.some((r) => r.kind === 'number' && r.field === 'topDays' && r.value === 7)).toBe(true);
  });

  it('no promotion services: perDay is 0 but ads row remains', () => {
    const m = buildAppliedCalculatorModel({ adsCount: 3, boostsCount: 0, draft: baseDraft });
    expect(m.rows).toEqual([{ kind: 'number', field: 'adsCount', value: 3 }]);
    expect(m.perDaySom).toBe(0);
  });

  it('all toggles and top 30: sums all mock prices', () => {
    const draft: PromotionDraft = {
      ...baseDraft,
      services: {
        top: true,
        priceHighlight: true,
        colorHighlight: true,
        urgent: true,
        reels: true,
        autoRenew: true,
      },
      top: { enabled: true, days: 30 },
    };
    const m = buildAppliedCalculatorModel({ adsCount: 1, boostsCount: 1, draft });
    // 200 + 7000 + 3000 + 5000 + 8000 + 2000 = 25200
    expect(m.perDaySom).toBe(25_200);
  });
});
