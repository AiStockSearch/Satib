import { canSellerReplyToReviewsList } from './canSellerReplyToReviewsList';

describe('canSellerReplyToReviewsList', () => {
  it('true when me matches seller slice', () => {
    expect(canSellerReplyToReviewsList('abc', 'abc')).toBe(true);
  });

  it('false when viewing another seller', () => {
    expect(canSellerReplyToReviewsList('me', 'other')).toBe(false);
  });

  it('false when me or seller id missing', () => {
    expect(canSellerReplyToReviewsList(undefined, 'x')).toBe(false);
    expect(canSellerReplyToReviewsList('x', '')).toBe(false);
  });
});
