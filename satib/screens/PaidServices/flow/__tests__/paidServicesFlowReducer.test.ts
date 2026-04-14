import type { PromotionDraft } from '../../domain/promotionDraft';
import { createInitialPaidServicesFlowState } from '../paidServicesFlowInitialState';
import { paidServicesFlowReducer } from '../paidServicesFlowReducer';
import type { PaidServicesFlowAction, PaidServicesFlowState } from '../paidServicesFlowTypes';

function reduce(state: PaidServicesFlowState, action: PaidServicesFlowAction): PaidServicesFlowState {
  return paidServicesFlowReducer(state, action);
}

describe('paidServicesFlowReducer', () => {
  it("createInitialPaidServicesFlowState returns independent promotion object trees", () => {
    const s0 = createInitialPaidServicesFlowState();
    const s1 = createInitialPaidServicesFlowState();

    expect(s0.promotion).not.toBe(s1.promotion);
    expect(s0.promotion.services).not.toBe(s1.promotion.services);
    expect(s0.promotion.top).not.toBe(s1.promotion.top);
  });

  it('packages/set merges into packages', () => {
    const s0 = createInitialPaidServicesFlowState();
    const s1 = reduce(s0, { type: 'packages/set', payload: { selectedPackageId: 'pkg-8', termsAccepted: true } });
    expect(s1.packages.selectedPackageId).toBe('pkg-8');
    expect(s1.packages.termsAccepted).toBe(true);
    expect(s1.packages.optionB).toBe(false);
  });

  it('promotion/set replaces promotion', () => {
    const s0 = createInitialPaidServicesFlowState();
    const next: PromotionDraft = {
      ...s0.promotion,
      services: { ...s0.promotion.services, reels: true },
    };
    const s1 = reduce(s0, { type: 'promotion/set', payload: next });
    expect(s1.promotion.services.reels).toBe(true);
  });

  it('placement/set replaces placement', () => {
    const s0 = createInitialPaidServicesFlowState();
    const s1 = reduce(s0, { type: 'placement/set', payload: {} });
    expect(s1.placement).toEqual({});
  });

  it('flowFlags/set merges flowFlags', () => {
    const s0 = createInitialPaidServicesFlowState();
    const s1 = reduce(s0, { type: 'flowFlags/set', payload: { enteredPromotion: true } });
    expect(s1.flowFlags.enteredPromotion).toBe(true);
  });

  it('promotionAdSelection/set merges promotion ad selection state', () => {
    const s0 = createInitialPaidServicesFlowState();
    const s1 = reduce(s0, {
      type: 'promotionAdSelection/set',
      payload: { selectedAdIds: ['ad-1', 'ad-2'], selectedMode: 'group' },
    });
    expect(s1.promotionAdSelection.selectedAdIds).toEqual(['ad-1', 'ad-2']);
    expect(s1.promotionAdSelection.selectedMode).toBe('group');
    expect(s1.promotionAdSelection.pageState).toEqual(s0.promotionAdSelection.pageState);
  });

  it('promotionAdSelection/set merges nested pageState fields', () => {
    const s0 = createInitialPaidServicesFlowState();
    const s1 = reduce(s0, {
      type: 'promotionAdSelection/set',
      payload: { pageState: { page: 3, hasNext: true } },
    });
    expect(s1.promotionAdSelection.pageState).toEqual({
      page: 3,
      pageSize: 10,
      hasNext: true,
      loading: false,
    });
  });

  it('promotionAdSelection/set keeps existing fields on partial updates', () => {
    const s0 = reduce(createInitialPaidServicesFlowState(), {
      type: 'promotionAdSelection/set',
      payload: {
        selectedAdIds: ['ad-10'],
        selectedMode: 'single',
        singleSelectedAdId: 'ad-10',
        pricingPerAd: 1200,
        pageState: { page: 2, pageSize: 20, hasNext: true, loading: true },
      },
    });
    const s1 = reduce(s0, {
      type: 'promotionAdSelection/set',
      payload: { pageState: { loading: false } },
    });

    expect(s1.promotionAdSelection.selectedAdIds).toEqual(['ad-10']);
    expect(s1.promotionAdSelection.selectedMode).toBe('single');
    expect(s1.promotionAdSelection.singleSelectedAdId).toBe('ad-10');
    expect(s1.promotionAdSelection.pricingPerAd).toBe(1200);
    expect(s1.promotionAdSelection.pageState).toEqual({
      page: 2,
      pageSize: 20,
      hasNext: true,
      loading: false,
    });
  });
});
