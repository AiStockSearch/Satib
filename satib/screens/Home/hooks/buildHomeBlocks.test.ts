import { buildHomeOverlayMode } from './buildHomeOverlayMode';

describe('buildHomeOverlayMode', () => {
  it('prefers empty over initial loading and refreshing', () => {
    expect(buildHomeOverlayMode({ isAllEmpty: true, isInitialLoading: true, isRefreshing: true })).toBe('empty');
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

