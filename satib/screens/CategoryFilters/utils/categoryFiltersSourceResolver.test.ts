import { resolveMapSourceSelection } from '@/screens/CategoryFilters/utils/categoryFiltersSourceResolver';

describe('resolveMapSourceSelection', () => {
  it('resolves list', () => {
    expect(resolveMapSourceSelection('list')).toEqual({ type: 'open-location-list' });
  });

  it('resolves geolocation', () => {
    expect(resolveMapSourceSelection('geo')).toEqual({ type: 'set-geolocation' });
  });

  it('resolves yandex map', () => {
    expect(resolveMapSourceSelection('yandex-map')).toEqual({
      type: 'open-map-picker',
      source: 'yandex',
    });
  });

  it('defaults to webview map', () => {
    expect(resolveMapSourceSelection('unknown')).toEqual({
      type: 'open-map-picker',
      source: 'webview',
    });
  });
});
