import { buildHomeOverlayMode } from './buildHomeOverlayMode';

describe('buildHomeOverlayMode', () => {
  it('prefers initialLoading over empty while the first batch is in flight (global loader)', () => {
    expect(buildHomeOverlayMode({ isAllEmpty: true, isInitialLoading: true, isRefreshing: true })).toBe(
      'initialLoading',
    );
  });

  it('returns initialLoading when set and not empty', () => {
    expect(buildHomeOverlayMode({ isAllEmpty: false, isInitialLoading: true, isRefreshing: true })).toBe('initialLoading');
  });

  it('returns refreshing when set and not empty/loading', () => {
    expect(buildHomeOverlayMode({ isAllEmpty: false, isInitialLoading: false, isRefreshing: true })).toBe('refreshing');
  });

  it('returns none when no flags', () => {
    expect(buildHomeOverlayMode({ isAllEmpty: false, isInitialLoading: false, isRefreshing: false })).toBe('none');
  });
});

