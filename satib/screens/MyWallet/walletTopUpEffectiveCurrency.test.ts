import { effectiveTopUpCurrencyForApi } from './walletTopUpEffectiveCurrency';

describe('effectiveTopUpCurrencyForApi', () => {
  it('forces UZS for PAYME regardless of UI selection', () => {
    expect(effectiveTopUpCurrencyForApi('PAYME', 'KZT')).toBe('UZS');
    expect(effectiveTopUpCurrencyForApi('PAYME', 'USD')).toBe('UZS');
  });

  it('preserves selection for CLICK', () => {
    expect(effectiveTopUpCurrencyForApi('CLICK', 'KZT')).toBe('KZT');
  });

  it('preserves selection for INTERNAL', () => {
    expect(effectiveTopUpCurrencyForApi('INTERNAL', 'TJS')).toBe('TJS');
  });
});
