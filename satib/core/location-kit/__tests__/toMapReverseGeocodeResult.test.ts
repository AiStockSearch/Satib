import { toMapReverseGeocodeResult } from '../format/toMapReverseGeocodeResult';

describe('toMapReverseGeocodeResult', () => {
  it('maps label and optional fields to MapReverseGeocodeResult', () => {
    expect(
      toMapReverseGeocodeResult({
        label: 'Line 1',
        cityName: 'Tashkent',
        regionName: 'TAS',
        countryCode: 'UZ',
        provider: 'osm',
        coordinateOnly: false,
      }),
    ).toEqual({
      addressLabel: 'Line 1',
      city: 'Tashkent',
      district: undefined,
      countryCode: 'UZ',
    });
  });

  it('uses undefined city when cityName omitted', () => {
    expect(
      toMapReverseGeocodeResult({
        label: 'Only label',
        provider: 'fallback',
        coordinateOnly: true,
      }),
    ).toEqual({
      addressLabel: 'Only label',
      city: undefined,
      district: undefined,
      countryCode: undefined,
    });
  });
});
