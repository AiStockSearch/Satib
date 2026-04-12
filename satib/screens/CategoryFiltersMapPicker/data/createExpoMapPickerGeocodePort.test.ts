import * as Location from 'expo-location';

import { createExpoMapPickerGeocodePort } from './createExpoMapPickerGeocodePort';

jest.mock('expo-location', () => ({
  geocodeAsync: jest.fn(),
  reverseGeocodeAsync: jest.fn(),
}));

const geocodeAsync = Location.geocodeAsync as jest.MockedFunction<typeof Location.geocodeAsync>;
const reverseGeocodeAsync = Location.reverseGeocodeAsync as jest.MockedFunction<
  typeof Location.reverseGeocodeAsync
>;

describe('createExpoMapPickerGeocodePort', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('returns no candidates for whitespace-only query', async () => {
    const port = createExpoMapPickerGeocodePort({
      coordinateFallbackLabel: (la, ln) => `pt:${la},${ln}`,
    });
    await expect(port.searchByText('   ', {})).resolves.toEqual([]);
  });

  it('maps expo geocode results for address scope', async () => {
    geocodeAsync.mockResolvedValueOnce([
      {
        latitude: 55.75,
        longitude: 37.62,
        city: 'Moscow',
        street: 'Tverskaya',
        name: '1',
      } as Location.LocationGeocodedLocation,
    ]);
    const port = createExpoMapPickerGeocodePort({
      coordinateFallbackLabel: () => 'fallback',
    });
    const r = await port.searchByText('Moscow, Tverskaya', { scope: 'address', limit: 3 });
    expect(r).toHaveLength(1);
    expect(r[0]).toMatchObject({
      latitude: 55.75,
      longitude: 37.62,
      precision: 'house',
    });
    expect(r[0]?.title).toMatch(/Moscow/i);
    expect(geocodeAsync).toHaveBeenCalledWith('Moscow, Tverskaya');
  });

  it('filters by nearBounds when provider returns multiple points', async () => {
    geocodeAsync.mockResolvedValueOnce([
      { latitude: 10, longitude: 10, city: 'Far' } as Location.LocationGeocodedLocation,
      { latitude: 55.76, longitude: 37.63, city: 'Near' } as Location.LocationGeocodedLocation,
    ]);
    const port = createExpoMapPickerGeocodePort({ coordinateFallbackLabel: () => 'x' });
    const nearBounds = {
      southWest: { latitude: 55.0, longitude: 37.0 },
      northEast: { latitude: 56.0, longitude: 38.0 },
    };
    const r = await port.searchByText('test', { scope: 'address', nearBounds, limit: 5 });
    expect(r).toHaveLength(1);
    expect(r[0]?.latitude).toBe(55.76);
  });

  it('adds tashkent fallback when geocode fails and query matches', async () => {
    geocodeAsync.mockRejectedValueOnce(new Error('network'));
    const port = createExpoMapPickerGeocodePort({ coordinateFallbackLabel: () => 'x' });
    const r = await port.searchByText('Ташкент', { scope: 'city' });
    expect(r.length).toBeGreaterThanOrEqual(1);
    expect(r[0]?.id).toBe('tashkent-fallback');
  });

  it('reverseByCoordinate uses formatted label from expo', async () => {
    reverseGeocodeAsync.mockResolvedValueOnce([
      {
        city: 'Berlin',
        street: 'Main',
        district: null,
        name: null,
        region: null,
        country: null,
        postalCode: null,
      } as Location.LocationGeocodedAddress,
    ]);
    const port = createExpoMapPickerGeocodePort({ coordinateFallbackLabel: () => 'fb' });
    const r = await port.reverseByCoordinate(52.5, 13.4);
    expect(r?.addressLabel).toContain('Berlin');
  });

  it('reverseByCoordinate uses coordinateFallbackLabel when provider fails', async () => {
    reverseGeocodeAsync.mockRejectedValueOnce(new Error('no'));
    const port = createExpoMapPickerGeocodePort({
      coordinateFallbackLabel: (la, ln) => `FB ${la.toFixed(2)} ${ln.toFixed(2)}`,
    });
    const r = await port.reverseByCoordinate(1, 2);
    expect(r?.addressLabel).toBe('FB 1.00 2.00');
  });
});
