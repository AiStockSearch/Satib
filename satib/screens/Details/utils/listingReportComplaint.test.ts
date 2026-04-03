import { i18n } from '@/i18n/i18nInstance';

import {
  LISTING_REPORT_REASON_IDS,
  buildListingComplaintBody,
  buildLocalizedListingReportReasonCatalog,
} from './listingReportComplaint';

describe('listingReportComplaint', () => {
  it('buildLocalizedListingReportReasonCatalog preserves ids and order', () => {
    i18n.activate('ru');
    const catalog = buildLocalizedListingReportReasonCatalog(i18n);
    expect(catalog.map((r) => r.id)).toEqual([...LISTING_REPORT_REASON_IDS]);
    expect(catalog.every((r) => r.label.trim().length > 0)).toBe(true);
  });

  it('buildListingComplaintBody uses localized reason labels and header', () => {
    i18n.activate('en');
    const catalog = buildLocalizedListingReportReasonCatalog(i18n);
    const body = buildListingComplaintBody(
      'ad-1',
      { reasons: ['other'], comment: 'note' },
      catalog,
      i18n
    );
    expect(body.objectId).toBe('ad-1');
    expect(body.reason).toBe('other');
    expect(body.text.toLowerCase()).toContain('note');
    expect(body.text.toLowerCase()).not.toContain('причины');
    expect(body.text.toLowerCase()).not.toContain('другое');
  });

  it('buildListingComplaintBody Russian header contains prefix and label', () => {
    i18n.activate('ru');
    const catalog = buildLocalizedListingReportReasonCatalog(i18n);
    const body = buildListingComplaintBody(
      'ad-2',
      { reasons: ['fraud'], comment: '' },
      catalog,
      i18n
    );
    expect(body.text).toContain('Причины');
    expect(body.text).toContain('мошенничеств');
  });
});
