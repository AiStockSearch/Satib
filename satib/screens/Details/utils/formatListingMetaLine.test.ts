import { i18n } from '@/i18n/i18nInstance';

import { formatListingMetaLine } from './formatListingMetaLine';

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
});
