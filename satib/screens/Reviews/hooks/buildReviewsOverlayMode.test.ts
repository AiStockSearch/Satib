import { buildReviewsOverlayMode } from './buildReviewsOverlayMode';

describe('buildReviewsOverlayMode', () => {
  it('initial loading wins', () => {
    expect(
      buildReviewsOverlayMode({
        isListEmpty: true,
        isInitialLoading: true,
        isRefreshing: true,
      })
    ).toBe('initialLoading');
  });

  it('empty when not loading', () => {
    expect(
      buildReviewsOverlayMode({
        isListEmpty: true,
        isInitialLoading: false,
        isRefreshing: false,
      })
    ).toBe('empty');
  });

  it('refreshing when list visible', () => {
    expect(
      buildReviewsOverlayMode({
        isListEmpty: false,
        isInitialLoading: false,
        isRefreshing: true,
      })
    ).toBe('refreshing');
  });

  it('none', () => {
    expect(
      buildReviewsOverlayMode({
        isListEmpty: false,
        isInitialLoading: false,
        isRefreshing: false,
      })
    ).toBe('none');
  });
});
