import { buildAdSelectionTotals } from '../adSelectionCalculator';

describe('buildAdSelectionTotals', () => {
  it('returns zero total for empty selection', () => {
    expect(buildAdSelectionTotals({ perAdPrice: 15000, selectedCount: 0 })).toEqual({
      selectedCount: 0,
      perAdPrice: 15000,
      totalPrice: 0,
    });
  });

  it('multiplies per-ad price by selected count', () => {
    expect(buildAdSelectionTotals({ perAdPrice: 15000, selectedCount: 3 }).totalPrice).toBe(45000);
  });

  it('normalizes fractional selectedCount by flooring', () => {
    expect(buildAdSelectionTotals({ perAdPrice: 100, selectedCount: 2.9 })).toEqual({
      selectedCount: 2,
      perAdPrice: 100,
      totalPrice: 200,
    });
  });

  it('clamps negative values to zero', () => {
    expect(buildAdSelectionTotals({ perAdPrice: -100, selectedCount: -2 })).toEqual({
      selectedCount: 0,
      perAdPrice: 0,
      totalPrice: 0,
    });
  });

  it('normalizes NaN and Infinity to zero', () => {
    expect(buildAdSelectionTotals({ perAdPrice: Number.NaN, selectedCount: Number.POSITIVE_INFINITY })).toEqual({
      selectedCount: 0,
      perAdPrice: 0,
      totalPrice: 0,
    });
  });
});
