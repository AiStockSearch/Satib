import { validateListingCoordinateAddressMatch } from '../validate/validateListingCoordinateAddressMatch';

describe('validateListingCoordinateAddressMatch', () => {
  it('returns ok for minimal valid location', () => {
    const result = validateListingCoordinateAddressMatch({
      addressLabel: 'Ташкент, Навои',
      latitude: 41.31,
      longitude: 69.27,
    });
    expect(result).toEqual({ ok: true });
  });

  it('fails when house in label differs from structured house', () => {
    const result = validateListingCoordinateAddressMatch({
      addressLabel: 'Ташкент, ул. Навои, дом 10',
      latitude: 41.31,
      longitude: 69.27,
      houseNumber: '12',
    });
    expect(result).toEqual({ ok: false, errorKey: 'house_mismatch' });
  });

  it('fails strict mode when required fields are missing', () => {
    const result = validateListingCoordinateAddressMatch(
      {
        addressLabel: 'Ташкент, ул. Навои, дом 10',
        latitude: 41.31,
        longitude: 69.27,
        houseNumber: '10',
        cityName: 'Ташкент',
      },
      { requireFullAddress: true },
    );
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.errorKey).toBe('missing_required_fields');
      expect(result.missingFields).toEqual(
        expect.arrayContaining(['countryCode', 'districtName', 'street', 'postalCode']),
      );
    }
  });
});
