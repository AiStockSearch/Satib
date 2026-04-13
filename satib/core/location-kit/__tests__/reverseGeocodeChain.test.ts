import * as Location from 'expo-location';

import { clearOsmReverseCacheForTests } from '../resolve/osmReverseCache';
import { resolveAddressFromLatLng } from '../resolve/reverseGeocodeChain';

jest.mock('expo-location', () => ({
  reverseGeocodeAsync: jest.fn(),
}));

describe('resolveAddressFromLatLng', () => {
  beforeEach(() => {
    clearOsmReverseCacheForTests();
    globalThis.fetch = jest.fn() as unknown as typeof fetch;
    (Location.reverseGeocodeAsync as jest.Mock).mockReset();
  });

  afterEach(() => {
    clearOsmReverseCacheForTests();
  });

  it('uses OSM when display_name present', async () => {
    (globalThis.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: async () => ({ display_name: 'Osm Addr', address: { city: 'C' } }),
    });
    const r = await resolveAddressFromLatLng(41, 69, { acceptLanguage: 'ru' });
    expect(r.provider).toBe('osm');
    expect(r.label).toBe('Osm Addr');
  });

  it('falls back to expo when OSM empty', async () => {
    (globalThis.fetch as jest.Mock).mockResolvedValue({ ok: true, json: async () => ({}) });
    (Location.reverseGeocodeAsync as jest.Mock).mockResolvedValue([
      {
        city: 'ExpoCity',
        district: null,
        street: 'S',
        name: null,
        postalCode: null,
        region: 'R',
        country: 'U',
        isoCountryCode: 'UZ',
      },
    ]);
    const r = await resolveAddressFromLatLng(10, 20, { acceptLanguage: 'ru' });
    expect(r.provider).toBe('expo');
    expect(r.cityName).toBe('ExpoCity');
  });

  it('uses localHeuristic after expo fails', async () => {
    (globalThis.fetch as jest.Mock).mockResolvedValue({ ok: false });
    (Location.reverseGeocodeAsync as jest.Mock).mockRejectedValue(new Error('net'));
    const r = await resolveAddressFromLatLng(1, 2, {
      acceptLanguage: 'ru',
      localHeuristic: () => 'HeurCity',
      coordinateFallbackPointLabel: 'Точка',
    });
    expect(r.label).toBe('HeurCity');
    expect(r.coordinateOnly).toBeFalsy();
  });

  it('coordinate fallback when all fail', async () => {
    (globalThis.fetch as jest.Mock).mockResolvedValue({ ok: false });
    (Location.reverseGeocodeAsync as jest.Mock).mockResolvedValue([]);
    const r = await resolveAddressFromLatLng(3, 4, {
      acceptLanguage: 'ru',
      coordinateFallbackPointLabel: 'Pt',
    });
    expect(r.coordinateOnly).toBe(true);
    expect(r.label).toContain('3.000000');
    expect(r.label.startsWith('Pt:')).toBe(true);
  });

  it('returns coordinate fallback when signal already aborted without calling fetch', async () => {
    const ac = new AbortController();
    ac.abort();
    const r = await resolveAddressFromLatLng(9, 8, {
      acceptLanguage: 'ru',
      signal: ac.signal,
      coordinateFallbackPointLabel: 'Точка',
    });
    expect(r.coordinateOnly).toBe(true);
    expect(r.provider).toBe('fallback');
    expect(globalThis.fetch).not.toHaveBeenCalled();
    expect(Location.reverseGeocodeAsync).not.toHaveBeenCalled();
  });
});
