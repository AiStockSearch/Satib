import * as Location from 'expo-location';

import { clearOsmReverseCacheForTests } from '../resolve/osmReverseCache';
import { clearReverseHistoryForTests } from '../resolve/pipeline/historyCache';
import { resolveAddressFromLatLng } from '../resolve/reverseGeocodeChain';

jest.mock('expo-location', () => ({
  reverseGeocodeAsync: jest.fn(),
}));

describe('resolveAddressFromLatLng', () => {
  beforeEach(() => {
    clearOsmReverseCacheForTests();
    clearReverseHistoryForTests();
    globalThis.fetch = jest.fn() as unknown as typeof fetch;
    (Location.reverseGeocodeAsync as jest.Mock).mockReset();
  });

  afterEach(() => {
    clearOsmReverseCacheForTests();
    clearReverseHistoryForTests();
  });

  it('uses OSM when display_name present and required fields complete', async () => {
    (globalThis.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: async () => ({
        display_name: 'Osm Addr',
        address: {
          city: 'C',
          city_district: 'D',
          postcode: '100000',
          road: 'Road',
          house_number: '10',
          country_code: 'uz',
        },
      }),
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
        district: 'ExpoDistrict',
        street: 'S',
        name: '1',
        postalCode: '100001',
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

  it('returns coordinate fallback for non-finite coordinates without calling providers', async () => {
    const r = await resolveAddressFromLatLng(Number.NaN, Number.POSITIVE_INFINITY, {
      acceptLanguage: 'ru',
      coordinateFallbackPointLabel: 'Pt',
    });
    expect(r.coordinateOnly).toBe(true);
    expect(r.provider).toBe('fallback');
    expect(r.label.startsWith('Pt:')).toBe(true);
    expect(globalThis.fetch).not.toHaveBeenCalled();
    expect(Location.reverseGeocodeAsync).not.toHaveBeenCalled();
  });

  it('uses history layer on repeated coordinates after successful complete resolution', async () => {
    (Location.reverseGeocodeAsync as jest.Mock).mockResolvedValue([
      {
        city: 'ExpoCity',
        district: 'ExpoDistrict',
        street: 'ExpoStreet',
        name: '7A',
        postalCode: '100002',
        region: 'ExpoRegion',
        country: 'Uzbekistan',
        isoCountryCode: 'UZ',
      },
    ]);
    const first = await resolveAddressFromLatLng(50, 60, { acceptLanguage: 'ru' });
    expect(first.provider).toBe('expo');

    (Location.reverseGeocodeAsync as jest.Mock).mockClear();
    (globalThis.fetch as jest.Mock).mockClear();

    const second = await resolveAddressFromLatLng(50, 60, { acceptLanguage: 'ru' });
    expect(second.provider).toBe('expo');
    expect(second.label).toBe(first.label);
    expect(Location.reverseGeocodeAsync).not.toHaveBeenCalled();
    expect(globalThis.fetch).not.toHaveBeenCalled();
  });
});
