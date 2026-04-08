import { i18n } from '@/i18n/i18nInstance';

import { formatListingMetaLine } from '../formatListingMetaLine';

describe('formatListingMetaLine', () => {
  const fixedNow = new Date('2026-04-06T15:00:00.000Z');

  it('includes listing number, views label and handles invalid date in Russian', () => {
    i18n.activate('ru');
    const line = formatListingMetaLine(
      { listingNumber: '42', publishedAt: 'not-a-date', views: 21 },
      i18n,
      fixedNow
    );
    expect(line).toContain('№');
    expect(line).toContain('42');
    expect(line).toContain('дата не указана');
    expect(line).toContain('21');
    expect(line).toContain('просмотр');
  });

  it('uses English view label for en locale', () => {
    i18n.activate('en');
    const line = formatListingMetaLine({ listingNumber: '', publishedAt: '', views: 1 }, i18n, fixedNow);
    expect(line).toMatch(/1/);
    expect(line.toLowerCase()).toContain('view');
    expect(line.toLowerCase()).not.toContain('просмотр');
  });

  it('normalizes negative/NaN views to 0', () => {
    i18n.activate('ru');
    const lineNegative = formatListingMetaLine(
      { listingNumber: '', publishedAt: '2026-04-06T10:00:00.000Z', views: -5 },
      i18n,
      fixedNow
    );
    expect(lineNegative).toContain('0');
    expect(lineNegative).toContain('просмотр');

    const lineNaN = formatListingMetaLine(
      { listingNumber: '', publishedAt: '2026-04-06T10:00:00.000Z', views: Number.NaN },
      i18n,
      fixedNow
    );
    expect(lineNaN).toContain('0');
    expect(lineNaN).toContain('просмотр');
  });

  it('uses Russian plural forms for views (1/2/5/21)', () => {
    i18n.activate('ru');
    const mk = (views: number) =>
      formatListingMetaLine({ listingNumber: '', publishedAt: '2026-04-06T10:00:00.000Z', views }, i18n, fixedNow);

    expect(mk(1)).toContain('1 просмотр');
    expect(mk(2)).toContain('2 просмотра');
    expect(mk(5)).toContain('5 просмотров');
    expect(mk(21)).toContain('21 просмотр');
  });
});

