import { clearOsmReverseCacheForTests } from '../resolve/osmReverseCache';
import { fetchOsmReverseGeocode } from '../resolve/osmReverse';

describe('fetchOsmReverseGeocode', () => {
  beforeEach(() => {
    clearOsmReverseCacheForTests();
    globalThis.fetch = jest.fn() as unknown as typeof fetch;
  });

  afterEach(() => {
    clearOsmReverseCacheForTests();
  });

  it('returns label and city when display_name present', async () => {
    (globalThis.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: async () => ({
        display_name: 'Foo  Bar',
        address: { city: 'Tashkent', state: 'TAS' },
      }),
    });
    const r = await fetchOsmReverseGeocode(41, 69, { acceptLanguage: 'ru' });
    expect(r?.label).toBe('Foo Bar');
    expect(r?.cityName).toBe('Tashkent');
    expect(r?.regionName).toBe('TAS');
  });

  it('returns full cached row (label + city + region) on second call', async () => {
    (globalThis.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: async () => ({
        display_name: 'Cached Line',
        address: { city: 'X', state: 'Y' },
      }),
    });
    const first = await fetchOsmReverseGeocode(1, 2, { acceptLanguage: 'ru' });
    expect(first?.cityName).toBe('X');
    expect(first?.regionName).toBe('Y');
    const second = await fetchOsmReverseGeocode(1, 2, { acceptLanguage: 'ru' });
    expect(second?.label).toBe('Cached Line');
    expect(second?.cityName).toBe('X');
    expect(second?.regionName).toBe('Y');
    expect(globalThis.fetch).toHaveBeenCalledTimes(1);
  });
});
