import { mapPromotionUiPaymentMethodToApi } from '../mapPromotionUiPaymentMethodToApi';

describe('mapPromotionUiPaymentMethodToApi', () => {
  it('maps wallet to INTERNAL', () => {
    expect(mapPromotionUiPaymentMethodToApi('wallet')).toBe('INTERNAL');
  });
  it('maps payme to PAYME', () => {
    expect(mapPromotionUiPaymentMethodToApi('payme')).toBe('PAYME');
  });
  it('maps click to CLICK', () => {
    expect(mapPromotionUiPaymentMethodToApi('click')).toBe('CLICK');
  });
  it('returns null for unknown', () => {
    expect(mapPromotionUiPaymentMethodToApi('paynet')).toBeNull();
    expect(mapPromotionUiPaymentMethodToApi(null)).toBeNull();
  });
});
