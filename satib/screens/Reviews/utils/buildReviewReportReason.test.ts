import { buildReviewReportRequestBody } from './buildReviewReportReason';

const catalog = [
  { id: 'spam', label: 'Спам или реклама' },
  { id: 'offensive', label: 'Оскорбления' },
];

describe('buildReviewReportRequestBody', () => {
  it('maps ids to labels and separates comment with blank line', () => {
    expect(
      buildReviewReportRequestBody({ reasons: ['spam', 'offensive'], comment: 'Sddd' }, catalog)
    ).toEqual({
      reason: 'Спам или реклама; Оскорбления\n\nSddd',
    });
  });

  it('only labels when comment empty', () => {
    expect(buildReviewReportRequestBody({ reasons: ['spam'], comment: '   ' }, catalog)).toEqual({
      reason: 'Спам или реклама',
    });
  });
});
