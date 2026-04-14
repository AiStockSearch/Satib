import { buildListingPriceDisplay } from '@/domain/listingDisplay';

describe('buildListingPriceDisplay', () => {
  it.each([
    [{ mode: 'fixed', amount: 278878, currency: 'сум' }, 'fixed', '278 878 сум'],
    [{ mode: 'negotiable' }, 'negotiable', 'Договорная'],
    [{ mode: 'free' }, 'free', 'Бесплатно'],
    [{ mode: 'exchange' }, 'exchange', 'Обмен'],
    [{ mode: 'missing' }, 'missing', 'Цена не указана'],
  ] as const)('maps %o to %s', (input, expectedKind, expectedText) => {
    const output = buildListingPriceDisplay({
      ...input,
      paidStatusCodes: [],
    });

    expect(output.kind).toBe(expectedKind);
    expect(output.text).toBe(expectedText);
    expect(output.badges).toEqual([]);
    expect(output.isHighlighted).toBe(false);
  });

  it('extracts urgent/top badges and marks as highlighted', () => {
    const output = buildListingPriceDisplay({
      mode: 'fixed',
      amount: 1000,
      currency: 'сум',
      paidStatusCodes: ['urgent', 'top'],
    });

    expect(output.badges).toEqual(['urgent', 'top']);
    expect(output.isHighlighted).toBe(true);
  });

  it.each([
    [{ mode: 'fixed', currency: 'сум' }, 'missing', 'Цена не указана'],
    [{ mode: 'fixed', amount: Number.NaN, currency: 'сум' }, 'missing', 'Цена не указана'],
    [{ mode: 'fixed', amount: Number.POSITIVE_INFINITY, currency: 'сум' }, 'missing', 'Цена не указана'],
  ] as const)('falls back fixed %o to missing', (input, expectedKind, expectedText) => {
    const output = buildListingPriceDisplay({
      ...input,
      paidStatusCodes: [],
    });

    expect(output.kind).toBe(expectedKind);
    expect(output.text).toBe(expectedText);
    expect(output.badges).toEqual([]);
    expect(output.isHighlighted).toBe(false);
  });

  it('normalizes paid status codes and deduplicates badges', () => {
    const output = buildListingPriceDisplay({
      mode: 'missing',
      paidStatusCodes: [' TOP ', 'Urgent', 'urgent', ''],
    });

    expect(output.badges).toEqual(['urgent', 'top']);
    expect(output.isHighlighted).toBe(true);
  });

  it('maps negative fixed amount to missing', () => {
    const output = buildListingPriceDisplay({
      mode: 'fixed',
      amount: -100,
      currency: 'сум',
      paidStatusCodes: [],
    });

    expect(output.kind).toBe('missing');
    expect(output.text).toBe('Цена не указана');
    expect(output.badges).toEqual([]);
    expect(output.isHighlighted).toBe(false);
  });
});
