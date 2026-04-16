import { normalizeListingAttributesForAdsApi } from '../domain/normalizeListingAttributesForAdsApi';

describe('normalizeListingAttributesForAdsApi', () => {
  it('coerces integer-like strings to numbers (salary_min / salary_max)', () => {
    expect(
      normalizeListingAttributesForAdsApi({
        salary_min: '2500000',
        salary_max: '350000',
        profession: 'avitolog',
      }),
    ).toEqual({
      salary_min: 2500000,
      salary_max: 350000,
      profession: 'avitolog',
    });
  });

  it('coerces decimal strings to numbers', () => {
    expect(normalizeListingAttributesForAdsApi({ diag: '1.25' })).toEqual({ diag: 1.25 });
  });

  it('keeps numeric-like attributes as strings for API schema', () => {
    expect(
      normalizeListingAttributesForAdsApi({
        capacity_kg: '12',
        shutter_count: '1500',
        plant_type: '32',
        size: '322323',
        features: '32323',
      }),
    ).toEqual({
      capacity_kg: '12',
      shutter_count: '1500',
      plant_type: '32',
      size: '322323',
      features: '32323',
    });
  });

  it('keeps enums and text unchanged', () => {
    expect(
      normalizeListingAttributesForAdsApi({
        schedule: 'fixed',
        city: '  Tashkent  ',
        industry: ['medicine', 'it_telecom'],
        used: true,
      }),
    ).toEqual({
      schedule: 'fixed',
      city: '  Tashkent  ',
      industry: ['medicine', 'it_telecom'],
      used: true,
    });
  });

  it('drops undefined and skips non-finite numbers', () => {
    expect(
      normalizeListingAttributesForAdsApi({
        a: undefined as any,
        b: Number.NaN,
        c: Number.POSITIVE_INFINITY,
      }),
    ).toEqual({});
  });
});
