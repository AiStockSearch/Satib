import {
  PRICE_MAX_LIMIT,
  clampNumber,
  parsePrice,
  percentToValue,
  valueToPercent,
} from '@/screens/CategoryFilters/components/Organisms/PriceFilterBlock/priceSliderMath';

describe('priceSliderMath', () => {
  it('clamps number in range', () => {
    expect(clampNumber(-10, 0, 100)).toBe(0);
    expect(clampNumber(50, 0, 100)).toBe(50);
    expect(clampNumber(150, 0, 100)).toBe(100);
  });

  it('parses price with fallback and max clamp', () => {
    expect(parsePrice('abc', 123)).toBe(123);
    expect(parsePrice('-5', 0)).toBe(0);
    expect(parsePrice(String(PRICE_MAX_LIMIT + 1000), 0)).toBe(PRICE_MAX_LIMIT);
  });

  it('converts percent and value consistently', () => {
    const middlePercent = valueToPercent(PRICE_MAX_LIMIT / 2);
    expect(Math.round(middlePercent)).toBe(50);
    expect(percentToValue(50)).toBe(500000000);
  });
});

