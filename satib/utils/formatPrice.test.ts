import { formatListingPriceText, formatPriceAmount, formatPriceDisplay } from './formatPrice';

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
