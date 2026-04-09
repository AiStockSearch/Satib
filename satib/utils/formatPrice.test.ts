import {
  formatListingPriceCompactText,
  formatListingPriceText,
  formatPriceAmount,
  formatPriceCompactAmount,
  formatPriceDisplay,
} from './formatPrice';

describe('formatPriceAmount', () => {
  it('formats with thousands grouping and two fraction digits (dot)', () => {
    const out = formatPriceAmount(278878);
    expect(out).toMatch(/^278[\s\u00a0\u202f]878\.00$/);
  });

  it('returns empty for invalid', () => {
    expect(formatPriceAmount(NaN)).toBe('');
    expect(formatPriceAmount(undefined)).toBe('');
  });
});

describe('formatPriceDisplay', () => {
  it('parses spaced amount and formats with fractions', () => {
    expect(formatPriceDisplay({ priceText: '278 878', currencyCode: 'сум' })).toMatch(
      /^278[\s\u00a0\u202f]878\.00 сум$/,
    );
  });

  it('joins preformatted non-numeric text as-is', () => {
    expect(formatPriceDisplay({ priceText: '—', currencyCode: 'сум' })).toBe('— сум');
  });

  it('handles missing parts', () => {
    expect(formatPriceDisplay({ priceText: '', currencyCode: 'USD' })).toBe('USD');
    expect(formatPriceDisplay({ priceText: '100', currencyCode: '' })).toBe('100.00');
  });

  it('parses amount and currency in one string when currencyCode empty', () => {
    expect(formatPriceDisplay({ priceText: '5500000000 UZS', currencyCode: '' })).toMatch(
      /^5[\s\u00a0\u202f]500[\s\u00a0\u202f]000[\s\u00a0\u202f]000\.00 UZS$/,
    );
  });
});

describe('formatListingPriceText', () => {
  it('groups integer amount and keeps currency suffix', () => {
    expect(formatListingPriceText('5500000000 UZS')).toMatch(
      /^5[\s\u00a0\u202f]500[\s\u00a0\u202f]000[\s\u00a0\u202f]000 UZS$/,
    );
  });

  it('returns non-numeric labels unchanged', () => {
    expect(formatListingPriceText('Договорная')).toBe('Договорная');
  });

  it('uses fraction formatting when decimal present', () => {
    expect(formatListingPriceText('278878,50 сум')).toMatch(/^278[\s\u00a0\u202f]878\.50 сум$/);
  });
});

describe('formatPriceCompactAmount', () => {
  it('formats thousand/million/billion buckets with comma and rounding', () => {
    expect(formatPriceCompactAmount(950)).toBe('950');
    expect(formatPriceCompactAmount(1_000)).toBe('1,0 тыс');
    expect(formatPriceCompactAmount(12_500)).toBe('12,5 тыс');
    expect(formatPriceCompactAmount(999_999)).toBe('1000,0 тыс');
    expect(formatPriceCompactAmount(1_000_000)).toBe('1,0 млн');
    expect(formatPriceCompactAmount(1_250_000)).toBe('1,3 млн');
    expect(formatPriceCompactAmount(1_000_000_000)).toBe('1,0 млрд');
    expect(formatPriceCompactAmount(-1_250_000)).toBe('-1,3 млн');
  });

  it('returns empty for invalid', () => {
    expect(formatPriceCompactAmount(undefined)).toBe('');
    expect(formatPriceCompactAmount(NaN)).toBe('');
    expect(formatPriceCompactAmount(Infinity)).toBe('');
  });
});

describe('formatListingPriceCompactText', () => {
  it('joins compact number and currency label', () => {
    expect(formatListingPriceCompactText(1_250_000, 'сум')).toBe('1,3 млн сум');
  });

  it('handles missing parts', () => {
    expect(formatListingPriceCompactText(undefined, 'UZS')).toBe('UZS');
    expect(formatListingPriceCompactText(1_000, '')).toBe('1,0 тыс');
  });
});
