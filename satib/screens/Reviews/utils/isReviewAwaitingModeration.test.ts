import { isReviewAwaitingModeration } from './isReviewAwaitingModeration';

describe('isReviewAwaitingModeration', () => {
  it('returns false for empty', () => {
    expect(isReviewAwaitingModeration(undefined)).toBe(false);
    expect(isReviewAwaitingModeration('')).toBe(false);
  });

  it('detects pending / moderation-like statuses', () => {
    expect(isReviewAwaitingModeration('pending')).toBe(true);
    expect(isReviewAwaitingModeration('PENDING_MODERATION')).toBe(true);
    expect(isReviewAwaitingModeration('in-moderation')).toBe(true);
    expect(isReviewAwaitingModeration('draft')).toBe(true);
  });

  it('returns false for published-like', () => {
    expect(isReviewAwaitingModeration('published')).toBe(false);
    expect(isReviewAwaitingModeration('approved')).toBe(false);
    expect(isReviewAwaitingModeration('active')).toBe(false);
  });
});
