import type { PromotionDraft } from '../../domain/promotionDraft';
import { createInitialPaidServicesFlowState } from '../paidServicesFlowInitialState';
import { paidServicesFlowReducer } from '../paidServicesFlowReducer';
import type { PaidServicesFlowAction, PaidServicesFlowState } from '../paidServicesFlowTypes';

function reduce(state: PaidServicesFlowState, action: PaidServicesFlowAction): PaidServicesFlowState {
  return paidServicesFlowReducer(state, action);
}

describe('paidServicesFlowReducer', () => {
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
});
