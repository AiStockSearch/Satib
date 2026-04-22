import {
  LISTING_REPORT_REASON_IDS,
  buildListingComplaintBody,
} from '../listingReportComplaint';

describe('listingReportComplaint', () => {
  it('LISTING_REPORT_REASON_IDS preserves ids and order', () => {
    expect([...LISTING_REPORT_REASON_IDS]).toEqual([
      'wrong-category',
      'fraud',
      'false-info',
      'forbidden-content',
      'duplicate',
      'unavailable',
      'other',
    ]);
  });

  it('buildListingComplaintBody maps to complaints contract and keeps context in reason', () => {
    const catalog = [
      { id: 'wrong-category', label: 'Wrong category' },
      { id: 'fraud', label: 'Fraud' },
      { id: 'false-info', label: 'False info' },
      { id: 'forbidden-content', label: 'Forbidden content' },
      { id: 'duplicate', label: 'Duplicate' },
      { id: 'unavailable', label: 'Unavailable' },
      { id: 'other', label: 'Other' },
    ] as const;
    const body = buildListingComplaintBody(
      'ad-1',
      { reasons: ['other'], comment: 'note' },
      Array.from(catalog),
      { reasonsHeaderPrefix: 'Reasons:' }
    );
    expect(body.objectId).toBe('ad-1');
    expect(body.objectType).toBe('AD');
    expect(body.reason).toContain('other');
    expect(body.reason.toLowerCase()).toContain('note');
    expect(body.reason).toContain('Reasons:');
    expect(body.reason).toContain('Other');
  });

  it('buildListingComplaintBody Russian header contains prefix and label', () => {
    const catalog = [
      { id: 'wrong-category', label: 'Неверная категория' },
      { id: 'fraud', label: 'Подозрение на мошенничество' },
      { id: 'false-info', label: 'Ложная информация' },
      { id: 'forbidden-content', label: 'Недопустимый контент' },
      { id: 'duplicate', label: 'Дубликат объявления' },
      { id: 'unavailable', label: 'Товар недоступен' },
      { id: 'other', label: 'Другое' },
    ] as const;
    const body = buildListingComplaintBody(
      'ad-2',
      { reasons: ['fraud'], comment: '' },
      Array.from(catalog),
      { reasonsHeaderPrefix: 'Причины:' }
    );
    expect(body.reason).toContain('Причины');
    expect(body.reason).toContain('мошенничеств');
  });
});

