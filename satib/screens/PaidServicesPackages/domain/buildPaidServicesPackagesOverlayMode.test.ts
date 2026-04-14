import { buildPaidServicesPackagesOverlayMode } from './buildPaidServicesPackagesOverlayMode';

describe('buildPaidServicesPackagesOverlayMode', () => {
  it('returns initialLoading above all other states', () => {
    expect(
      buildPaidServicesPackagesOverlayMode({
        isInitialLoading: true,
        hasError: true,
        isEmpty: true,
        isRefreshing: true,
      })
    ).toBe('initialLoading');
  });

  it('returns error when not initialLoading', () => {
    expect(
      buildPaidServicesPackagesOverlayMode({
        isInitialLoading: false,
        hasError: true,
        isEmpty: true,
        isRefreshing: true,
      })
    ).toBe('error');
  });

  it('returns empty when not initialLoading and no error', () => {
    expect(
      buildPaidServicesPackagesOverlayMode({
        isInitialLoading: false,
        hasError: false,
        isEmpty: true,
        isRefreshing: true,
      })
    ).toBe('empty');
  });

  it('returns refreshing when only refreshing flag is true', () => {
    expect(
      buildPaidServicesPackagesOverlayMode({
        isInitialLoading: false,
        hasError: false,
        isEmpty: false,
        isRefreshing: true,
      })
    ).toBe('refreshing');
  });

  it('returns none when no overlay state applies', () => {
    expect(
      buildPaidServicesPackagesOverlayMode({
        isInitialLoading: false,
        hasError: false,
        isEmpty: false,
        isRefreshing: false,
      })
    ).toBe('none');
  });
});
