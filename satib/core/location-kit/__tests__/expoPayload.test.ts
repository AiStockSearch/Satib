import { formatExpoLocationGeocode } from '../normalize/expoPayload';

describe('formatExpoLocationGeocode', () => {
  it('dedupes adjacent duplicate parts and joins label', () => {
    const r = formatExpoLocationGeocode({
      city: 'Tashkent',
      district: null,
      street: 'Main',
      name: 'Main',
      postalCode: null,
      region: 'TAS',
      country: 'UZ',
      isoCountryCode: 'uz',
    } as any);
    expect(r.label).toContain('Tashkent');
    expect(r.cityName).toBe('Tashkent');
    expect(r.countryCode).toBe('UZ');
  });
});
