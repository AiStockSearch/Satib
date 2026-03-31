import { formatReviewsCountLabel } from './formatReviewsCountLabel';

const w = { zero: 'Нет', one: 'отзыв', few: 'отзыва', many: 'отзывов' };

describe('formatReviewsCountLabel', () => {
  it('pluralizes without more', () => {
    expect(formatReviewsCountLabel(1, false, w)).toBe('1 отзыв');
    expect(formatReviewsCountLabel(2, false, w)).toBe('2 отзыва');
    expect(formatReviewsCountLabel(5, false, w)).toBe('5 отзывов');
    expect(formatReviewsCountLabel(21, false, w)).toBe('21 отзыв');
    expect(formatReviewsCountLabel(22, false, w)).toBe('22 отзыва');
  });

  it('uses many with hasMore', () => {
    expect(formatReviewsCountLabel(10, true, w)).toBe('10+ отзывов');
  });

  it('zero', () => {
    expect(formatReviewsCountLabel(0, false, w)).toBe('Нет');
  });
});
